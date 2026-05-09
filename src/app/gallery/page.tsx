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

  const GallerySkeleton = () => (
  <div className="space-y-6 sm:space-y-8">
    {/* Mobile Skeleton */}
    <div className="grid grid-cols-1 gap-6 sm:hidden">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden">
          <div className="overflow-hidden mb-4">
            <div className="w-full h-48 bg-[#D4D4D4] rounded"></div>
          </div>
          <div className="flex justify-between items-center">
            <div className="h-5 w-32 bg-[#D4D4D4] rounded"></div>
            <div className="h-4 w-12 bg-[#D4D4D4] rounded"></div>
          </div>
        </div>
      ))}
    </div>

    {/* Tablet Skeleton */}
    <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden">
          <div className="overflow-hidden mb-4">
            <div className="w-full h-40 bg-[#D4D4D4] rounded"></div>
          </div>
          <div className="flex justify-between items-center">
            <div className="h-5 w-28 bg-[#D4D4D4] rounded"></div>
            <div className="h-4 w-12 bg-[#D4D4D4] rounded"></div>
          </div>
        </div>
      ))}
    </div>

    {/* Desktop Skeleton */}
    <div className="hidden lg:block columns-3 gap-8 space-y-8">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="break-inside-avoid bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden">
          <div className="overflow-hidden mb-4">
            <div className="w-full h-32 lg:h-40 bg-[#D4D4D4] rounded"></div>
          </div>
          <div className="flex justify-between items-center">
            <div className="h-5 w-24 bg-[#D4D4D4] rounded"></div>
            <div className="h-4 w-12 bg-[#D4D4D4] rounded"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <section className="container mx-auto max-w-7xl">
        <motion.header 
          className="mb-12 sm:mb-20"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold uppercase tracking-tighter text-center sm:text-left">
            Collection
          </h1>
          <motion.p 
            className="mt-2 sm:mt-4 text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D4A373] text-center sm:text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Selected Works 2024 — 2026
          </motion.p>
        </motion.header>

        {loading ? (
          <GallerySkeleton />
        ) : items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#9A9A9A] text-base sm:text-lg">No artworks in the gallery yet.</p>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {/* Mobile: Single column */}
            <div className="grid grid-cols-1 gap-6 sm:hidden">
              {items.map((item, index) => (
                <div 
                  key={item.id}
                  className="bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden"
                >
                  <div className="overflow-hidden mb-4">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <h3 className="text-base sm:text-lg font-medium">{item.title}</h3>
                    <span className="text-xs text-[#9A9A9A]">
                      {new Date(item.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet: 2 columns */}
            <div className="hidden sm:grid lg:hidden grid-cols-2 gap-6">
              {items.map((item, index) => (
                <div 
                  key={item.id}
                  className="bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden"
                >
                  <div className="overflow-hidden mb-4">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <h3 className="text-base sm:text-lg font-medium">{item.title}</h3>
                    <span className="text-xs text-[#9A9A9A]">
                      {new Date(item.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: Masonry layout */}
            <div className="hidden lg:block columns-3 gap-8 space-y-8">
              {items.map((item, index) => (
                <motion.div 
                  key={item.id}
                  whileHover={{ scale: 0.98 }}
                  className="break-inside-avoid bg-[#E5E2DD] p-4 rounded-sm group relative overflow-hidden"
                >
                  <div className="overflow-hidden mb-4">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0"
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
          </div>
        )}
      </section>
    </div>
  );
}
