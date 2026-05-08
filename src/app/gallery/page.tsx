"use client";

import { motion } from "framer-motion";

const items = [
  { id: 1, src: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800", title: "Midnight Silk" },
  { id: 2, src: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&q=80&w=800", title: "Abstract Horizon" },
  { id: 3, src: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&q=80&w=800", title: "Chromatic Echo" },
  { id: 4, src: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=800", title: "Organic Flow" },
  { id: 5, src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=800", title: "Urban Fragment" },
  { id: 6, src: "https://images.unsplash.com/photo-1515405299443-f7151f085141?auto=format&fit=crop&q=80&w=800", title: "Solar Wind" },
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-20 px-6">
      <section className="container mx-auto">
        <header className="mb-20">
          <h1 className="text-8xl font-bold uppercase tracking-tighter">Collection</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#D4A373]">Selected Works 2024 — 2026</p>
        </header>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {items.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="break-inside-avoid bg-[#E5E2DD] p-4 rounded-sm group relative"
            >
              <div className="overflow-hidden mb-4">
                <img 
                  src={item.src} 
                  alt={item.title}
                  className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">{item.title}</h3>
                <span className="text-xs text-[#9A9A9A]">00{item.id}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
