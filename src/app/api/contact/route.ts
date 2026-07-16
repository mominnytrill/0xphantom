import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Rate limiting storage (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()


// Rate limiting function
function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000 // 15 minutes
  const maxRequests = 3 // Max 3 requests per 15 minutes

  const record = rateLimitStore.get(ip)
  
  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count++
  return true
}

// Verify Google reCAPTCHA v3 token server-side
async function verifyRecaptcha(token: string, ip: string): Promise<{ success: boolean; score?: number }> {
  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY
    if (!secretKey) {
      console.error('RECAPTCHA_SECRET_KEY is not set')
      return { success: false }
    }

    const params = new URLSearchParams({
      secret: secretKey,
      response: token,
      remoteip: ip,
    })

    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    })

    const data = await res.json()

    // action should match what we sent from the client ("contact_submit")
    if (!data.success || data.action !== 'contact_submit') {
      return { success: false, score: data.score }
    }

    // score ranges 0.0 (bot) - 1.0 (human); 0.5 is Google's recommended default threshold
    if (typeof data.score === 'number' && data.score < 0.5) {
      return { success: false, score: data.score }
    }

    return { success: true, score: data.score }
  } catch (error) {
    console.error('reCAPTCHA verification failed:', error)
    return { success: false }
  }
}

// Content validation - only check for obvious spam
function validateContent(content: string): boolean {
  // Check for excessive links (more than 1)
  const linkCount = (content.match(/http|https|www/gi) || []).length
  if (linkCount > 1) {
    return false
  }

  // Check for obvious spam patterns
  const obviousSpam = /\b(viagra|cialis|lottery|winner|congratulations|free\s+money|click\s+here|limited\s+offer|urgent|act\s+now)\b/i
  if (obviousSpam.test(content)) {
    return false
  }

  return true
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown'
    
    // Rate limiting
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const { 
      name, 
      email, 
      message, 
      confirm_email, 
      website, 
      human_check, 
      form_timestamp, 
      csrf_token,
      recaptcha_token
    } = await request.json()

    // Honeypot validation - bots will fill these fields
    if (confirm_email || website) {
      console.log('Bot detected - honeypot fields filled:', { confirm_email, website })
      return NextResponse.json(
        { error: 'Invalid submission' },
        { status: 400 }
      )
    }

    // reCAPTCHA v3 validation
    if (!recaptcha_token) {
      return NextResponse.json(
        { error: 'reCAPTCHA token missing' },
        { status: 400 }
      )
    }

    const recaptchaResult = await verifyRecaptcha(recaptcha_token, ip)
    if (!recaptchaResult.success) {
      console.log('reCAPTCHA verification failed:', { score: recaptchaResult.score })
      return NextResponse.json(
        { error: 'reCAPTCHA verification failed. Please try again.' },
        { status: 400 }
      )
    }

    // Required fields validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Human check validation
    if (!human_check || isNaN(Number(human_check))) {
      return NextResponse.json(
        { error: 'Please answer the math question correctly' },
        { status: 400 }
      )
    }

    // Verify math answer (simple validation)
    const mathParts = human_check.split('+')
    if (mathParts.length === 2) {
      const num1 = parseInt(mathParts[0].trim())
      const num2 = parseInt(mathParts[1].trim())
      if (num1 + num2 !== parseInt(human_check.split('=')[1]?.trim() || '0')) {
        return NextResponse.json(
          { error: 'Incorrect answer to math question' },
          { status: 400 }
        )
      }
    }

    // Timestamp validation - prevent instant submissions
    if (form_timestamp) {
      const submissionTime = Date.now()
      const formTime = parseInt(form_timestamp)
      const timeDiff = submissionTime - formTime
      
      if (timeDiff < 5000) { // Less than 5 seconds
        return NextResponse.json(
          { error: 'Please slow down and fill the form properly' },
          { status: 400 }
        )
      }
      
      if (timeDiff > 3600000) { // More than 1 hour
        return NextResponse.json(
          { error: 'Form expired. Please refresh and try again' },
          { status: 400 }
        )
      }
    }

    // Content validation for spam
    const combinedContent = `${name} ${email} ${message}`
    if (!validateContent(combinedContent)) {
      console.log('Spam detected:', { name, email, message })
      return NextResponse.json(
        { error: 'Message appears to be spam' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Name validation - no special characters, reasonable length
    if (name.length < 2 || name.length > 50 || !/^[a-zA-Z\s'-]+$/.test(name)) {
      return NextResponse.json(
        { error: 'Invalid name' },
        { status: 400 }
      )
    }

    // Message validation
    if (message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { error: 'Message must be between 10 and 1000 characters' },
        { status: 400 }
      )
    }

    const savedMessage = await prisma.message.create({
      data: {
        name,
        email,
        message,
      },
    })

    // Clean up rate limit for successful submissions
    const record = rateLimitStore.get(ip)
    if (record) {
      record.count = Math.max(0, record.count - 1)
    }

    return NextResponse.json(
      { message: 'Message sent successfully', id: savedMessage.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error saving message:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(messages)
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}
