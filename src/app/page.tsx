"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-32 pb-20 px-6">
      {/* Hero Section */}
      <section className="container mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15vw] md:text-[12vw] leading-none font-bold uppercase"
          >
            THE<br />OASIS
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-xs text-right hidden md:block"
          >
            <p className="text-sm uppercase tracking-widest leading-relaxed">
A Studio for my passion for art and design, where I create and share my work with the world.
            </p>
          </motion.div>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-8 h-[70vh] bg-[#E5E2DD] relative overflow-hidden rounded-sm group"
          >
            <img 
              src="art2.png" 
              alt="Art 1"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
            <div className="absolute bottom-6 left-6 text-white mix-blend-difference">
              <span className="text-xs uppercase tracking-widest">Featured Work</span>
              <h2 className="text-2xl italic">First Steps</h2>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-4 h-[70vh] bg-[#D4A373] relative overflow-hidden rounded-sm group"
          >
            <img 
              src="art1.jpeg" 
              alt="Art 2"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
            <div className="absolute bottom-6 left-6 text-white mix-blend-difference">
              <span className="text-xs uppercase tracking-widest">New Arrival</span>
              <h2 className="text-2xl italic">Caligraphy</h2>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto mt-40 text-center">
        <Link href="/gallery">
          <motion.div 
            whileHover={{ x: 20 }}
            className="inline-flex items-center space-x-6 group cursor-pointer"
          >
            <span className="text-6xl md:text-8xl font-light uppercase tracking-tighter transition-all group-hover:italic">
              Explore Gallery
            </span>
            <div className="w-20 h-20 rounded-full border border-[#2C2C2C] flex items-center justify-center group-hover:bg-[#2C2C2C] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="group-hover:stroke-white stroke-[#2C2C2C]">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </motion.div>
        </Link>
      </section>
    </div>
  );
}
