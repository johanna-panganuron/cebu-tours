"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { tours, categoryLabels } from "@/lib/data";
import { Tour } from "@/types";
import TourCard from "./TourCard";
import TourModal from "./TourModal";

const categories = ["all", "island-hopping", "diving", "hiking", "wildlife", "cultural"];

export default function ToursSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const filtered = activeCategory === "all"
    ? tours
    : tours.filter((t) => t.category === activeCategory);

  return (
    <section id="tours" className="py-24 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <motion.div
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.div
              className="h-px bg-[#e07b54]"
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            <span className="text-[#e07b54] text-xs font-medium tracking-widest uppercase">
              Handpicked Experiences
            </span>
          </motion.div>

          <motion.h2
            className="text-5xl font-light text-[#0f1c2e] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Our tours
          </motion.h2>

          <motion.p
            className="text-gray-500 text-sm max-w-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Every tour is led by local guides who know Cebu's hidden gems, timed for the best conditions, and limited in group size for a personal experience.
          </motion.p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex gap-2 flex-wrap mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative text-xs font-medium px-4 py-2 rounded-full border transition-colors duration-200 ${
                activeCategory === cat
                  ? "bg-[#0f1c2e] text-white border-[#0f1c2e]"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
              }`}
            >
              {/* active pill background slide */}
              {activeCategory === cat && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute inset-0 bg-[#0f1c2e] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {cat === "all" ? "All tours" : categoryLabels[cat]}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tour, i) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                layout
              >
                <TourCard tour={tour} onSelect={setSelectedTour} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {selectedTour && (
        <TourModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </section>
  );
}