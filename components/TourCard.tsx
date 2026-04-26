"use client";
import { motion } from "framer-motion";
import { categoryLabels } from "@/lib/data";
import { Tour } from "@/types";
import { useState } from "react";

const tourImages: Record<string, string> = {
  moalboal: "/images/moalboal.webp",       // Southern Island Hopping
  oslob: "/images/oslob.jpg",             // Whale Shark Watching
  kawasan: "/images/kawasan.jpg",         // Kawasan Falls Canyoneering
  malapascua: "/images/malapascua.jpg",   // Malapascua Thresher Shark
  cebu: "/images/cebu.jpg",              // Cebu City Heritage Walk
  bantayan: "/images/bantayan.jpg",       // Bantayan Island Escape
  tanon: "/images/tanon.jpg",            // South Cebu Reef Diving
  dalaguete: "/images/dalaguete.webp",     // Osmeña Peak Sunrise Hike
  camotes: "/images/camotes.jpg",         // Camotes Island Adventure
  carbonmarket: "/images/carbonmarket.webp", // Cebu Sacred & Street Food Tour
  nalusuan: "/images/nalusuan.jpg",       // Nalusuan Island
  olango: "/images/olango.webp",          // Olango Island Firefly & Wildlife
};

interface TourCardProps {
  tour: Tour;
  onSelect: (tour: Tour) => void;
  index: number;
}

export default function TourCard({ tour, onSelect, index }: TourCardProps) {
  const imageSrc = tourImages[tour.image] ?? tourImages.island;

  console.log("tour.image:", tour.image);
  console.log("resolved src:", imageSrc);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(tour)}
    >
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#0a6e8a]/30 hover:shadow-xl transition-all duration-300">
        {/* Illustration */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={tourImages[tour.image] ?? tourImages.island}
            alt={tour.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
            <span className="text-amber-400 text-xs">★</span>
            <span className="text-xs font-medium text-[#0f1c2e]">{tour.rating}</span>
            <span className="text-xs text-gray-400">({tour.reviews})</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-medium text-[#0f1c2e] leading-tight text-[15px]">{tour.title}</h3>
          </div>

          <div className="flex items-center gap-1.5 mb-3">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-[#0a6e8a] shrink-0">
              <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="text-xs text-gray-500">{tour.location}</span>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">{tour.description}</p>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xs text-gray-400">from</span>
                <span className="text-lg font-semibold text-[#0f1c2e]" style={{ fontFamily: "var(--font-display)" }}>
                  ₱{tour.price.toLocaleString()}
                </span>
              </div>
              <div className="text-xs text-gray-400">{tour.duration}</div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#0a6e8a] text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-[#085a72] transition-colors"
            >
              View details
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
