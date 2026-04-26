"use client";
import { motion, AnimatePresence } from "framer-motion";

import { categoryLabels } from "@/lib/data";
import { Tour } from "@/types";

interface TourModalProps {
  tour: Tour;
  onClose: () => void;
}

export default function TourModal({ tour, onClose }: TourModalProps) {
  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ minHeight: "100vh" }}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[88vh] overflow-y-auto z-10 shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-7 py-5 flex items-start justify-between z-10">
            <div>
              <span className="text-xs text-[#0a6e8a] font-medium bg-[#e0f4f9] px-3 py-1 rounded-full">
                {categoryLabels[tour.category]}
              </span>
              <h2
                className="text-2xl font-light text-[#0f1c2e] mt-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {tour.title}
              </h2>
              <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                <span>📍 {tour.location}</span>
                <span>⏱ {tour.duration}</span>
                <span>👥 Max {tour.maxGroup} pax</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0 ml-4 mt-1"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1L1 11" stroke="#0f1c2e" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="px-7 py-6 space-y-7">
            {/* Price + CTA */}
            <div className="flex items-center justify-between bg-[#f5f9fb] rounded-2xl p-5">
              <div>
                <div className="text-xs text-gray-400 mb-0.5">Starting from</div>
                <div className="text-3xl font-light text-[#0f1c2e]" style={{ fontFamily: "var(--font-display)" }}>
                  ₱{tour.price.toLocaleString()}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-amber-400 text-sm">{"★".repeat(Math.floor(tour.rating))}</span>
                  <span className="text-xs text-gray-400">{tour.rating} · {tour.reviews} reviews</span>
                </div>
              </div>
              <a
                href="#booking"
                onClick={onClose}
                className="bg-[#e07b54] text-white font-medium text-sm px-6 py-3 rounded-full hover:bg-[#c9673e] transition-colors"
              >
                Book this tour
              </a>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 text-sm leading-relaxed">{tour.description}</p>
            </div>

            {/* Highlights */}
            <div>
              <h3 className="text-sm font-medium text-[#0f1c2e] mb-3">Highlights</h3>
              <div className="grid grid-cols-2 gap-2">
                {tour.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0a6e8a] shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary Timeline */}
            <div>
              <h3 className="text-sm font-medium text-[#0f1c2e] mb-4">Itinerary</h3>
              <div className="relative">
                <div className="absolute left-[52px] top-0 bottom-0 w-px bg-gray-200" />
                <div className="space-y-4">
                  {tour.itinerary.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-[52px] shrink-0 text-right">
                        <span className="text-xs font-mono text-[#0a6e8a] font-medium">{item.time}</span>
                      </div>
                      <div className="relative flex items-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#0a6e8a] border-2 border-white ring-1 ring-[#0a6e8a] z-10 shrink-0" />
                      </div>
                      <div className="pb-1">
                        <p className="text-xs text-gray-600 leading-relaxed">{item.activity}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Includes / Excludes */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-[#0f1c2e] mb-3 flex items-center gap-2">
                  <span className="text-green-500">✓</span> Included
                </h3>
                <ul className="space-y-1.5">
                  {tour.includes.map((item) => (
                    <li key={item} className="text-xs text-gray-500 flex items-start gap-2">
                      <span className="text-green-400 shrink-0 mt-0.5">✓</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-[#0f1c2e] mb-3 flex items-center gap-2">
                  <span className="text-red-400">✕</span> Not included
                </h3>
                <ul className="space-y-1.5">
                  {tour.excludes.map((item) => (
                    <li key={item} className="text-xs text-gray-500 flex items-start gap-2">
                      <span className="text-red-300 shrink-0 mt-0.5">✕</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
