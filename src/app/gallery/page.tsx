"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
}

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGalleryItems();
  }, []);

  const fetchGalleryItems = async () => {
    try {
      const response = await fetch("/api/gallery");
      if (response.ok) {
        const data = await response.json();
        setItems(data);
      }
    } catch (error) {
      console.error("Error fetching gallery items:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6">
        <section className="container mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4A373]"></div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <section className="container mx-auto">
        <header className="mb-20">
          <h1 className="text-8xl font-bold uppercase tracking-tighter">Collection</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#D4A373]">Selected Works 2024 — 2026</p>
        </header>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#9A9A9A] text-lg">No artworks in the gallery yet.</p>
          </div>
        ) : (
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
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <span className="text-xs text-[#9A9A9A]">
                    {new Date(item.createdAt).getFullYear()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
