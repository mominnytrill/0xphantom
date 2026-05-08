"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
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
                <a href="mailto:hello@theoasis.art" className="text-3xl hover:italic transition-all">hello@theoasis.art</a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D4A373] mb-2">Social</p>
                <div className="flex space-x-6 text-xl">
                  <a href="#" className="hover:text-[#D4A373]">Instagram</a>
                  <a href="#" className="hover:text-[#D4A373]">Behance</a>
                  <a href="#" className="hover:text-[#D4A373]">Twitter</a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
                required
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
                required
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message" 
                rows={4}
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors resize-none"
                required
              ></textarea>
              
              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  Message sent successfully!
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
