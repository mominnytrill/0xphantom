"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-32 pb-20 px-6">
      <section className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-8xl font-bold uppercase leading-none mb-10"
            >
              The<br />Story
            </motion.h1>
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
Hello my name is Abdul Momin and I am a passionate artist and designer. I create art in my free time. The Oasis is a studio for my passion for art and design, where I create and share my work with the world.
              </p>
              <p>
I try to escape this digital realm and find solace in the tangible world of art and design. Feel free to explore my creations and connect with me on this artistic journey.
              </p>
            </div>
          </div>
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="aspect-[3/4] bg-[#D4A373] rounded-sm overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000" 
                alt="Studio"
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
              />
            </motion.div>
            <div className="absolute -bottom-10 -left-10 bg-[#2C2C2C] p-8 text-white max-w-[200px]">
              <p className="text-xs uppercase tracking-widest leading-loose">
                "Art is the only way to run away without leaving home." — Twyla Tharp
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
