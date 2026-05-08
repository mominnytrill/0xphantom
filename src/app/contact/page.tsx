"use client";

import { motion } from "framer-motion";

export default function Contact() {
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

            <form className="space-y-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
              />
              <textarea 
                placeholder="Message" 
                rows={4}
                className="w-full bg-transparent border-b border-[#2C2C2C]/20 py-4 focus:outline-none focus:border-[#2C2C2C] transition-colors"
              ></textarea>
              <button className="bg-[#2C2C2C] text-white px-12 py-4 uppercase tracking-widest hover:bg-[#D4A373] transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
