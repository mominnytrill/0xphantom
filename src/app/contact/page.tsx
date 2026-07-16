"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    // Anti-bot fields
    confirm_email: "", // Honeypot
    website: "", // Another honeypot
    human_check: "", // Simple math question
    form_timestamp: "", // Timestamp validation
    csrf_token: "" // CSRF protection
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [mathQuestion, setMathQuestion] = useState({ num1: 0, num2: 0, answer: 0 });
  const formRef = useRef<HTMLFormElement>(null);

  // Initialize anti-bot measures
  useEffect(() => {
    // Generate math question
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setMathQuestion({ num1, num2, answer: num1 + num2 });
    
    // Set timestamp
    setFormData(prev => ({ ...prev, form_timestamp: Date.now().toString() }));
    
    // Generate CSRF token
    const token = btoa(Date.now().toString() + Math.random().toString(36).substring(2));
    setFormData(prev => ({ ...prev, csrf_token: token }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Get a fresh reCAPTCHA v3 token for this submission
      const recaptchaToken: string = await new Promise((resolve, reject) => {
        if (!window.grecaptcha) {
          reject(new Error("reCAPTCHA not loaded"));
          return;
        }
        window.grecaptcha.ready(() => {
          window.grecaptcha
            .execute(RECAPTCHA_SITE_KEY, { action: "contact_submit" })
            .then(resolve)
            .catch(reject);
        });
      });

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptcha_token: recaptchaToken }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ 
          name: "", 
          email: "", 
          message: "",
          confirm_email: "",
          website: "",
          human_check: "",
          form_timestamp: Date.now().toString(),
          csrf_token: btoa(Date.now().toString() + Math.random().toString(36).substring(2))
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center">
      <section className="container mx-auto">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10vw] font-bold uppercase tracking-tighter mb-20"
          >
            Let's Talk
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D4A373] mb-2">Inquiries</p>
                <a href="mailto:thecreatedoasis@gmail.com" className="text-3xl hover:italic transition-all text-xs md:text-3xl">thecreatedoasis@gmail.com</a>
              </div>
              
            </div>

            <form onSubmit={handleSubmit} ref={formRef} className="space-y-6">
              {/* Honeypot fields - hidden from humans but visible to bots */}
              <input 
                type="text" 
                name="confirm_email"
                value={formData.confirm_email}
                onChange={handleChange}
                placeholder="Confirm Email" 
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />
              <input 
                type="text" 
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="Website" 
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />
              
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
                required
                autoComplete="name"
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
                required
                autoComplete="email"
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message" 
                rows={4}
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors resize-none"
                required
                autoComplete="off"
              ></textarea>
              
              {/* Human verification - math question */}
              <div className="flex items-center space-x-4">
                <span className="text-sm">What is {mathQuestion.num1} + {mathQuestion.num2}?</span>
                <input 
                  type="text" 
                  name="human_check"
                  value={formData.human_check}
                  onChange={handleChange}
                  placeholder="Answer" 
                  className="w-20 bg-transparent border-b border-[#2C2C2C]/20 py-2 focus:outline-none focus:border-[#2C2C2C] transition-colors"
                  required
                  autoComplete="off"
                />
              </div>
              
              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  Message sent successfully
                </div>
              )}
              
              {submitStatus === "error" && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  Failed to send message. Please try again.
                </div>
              )}
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="bg-[#2C2C2C] text-white px-12 py-4 uppercase tracking-widest hover:bg-[#D4A373] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
