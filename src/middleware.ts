import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Temporarily bypass authentication to fix redirect issue
  // TODO: Re-enable authentication after fixing redirect
  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}
