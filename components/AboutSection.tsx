"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const guides = [
  { name: "Kuya Renz", specialty: "Island hopping & free diving", years: 8, img: "/profiles/KuyaRenz.png" },
  { name: "Ate Mariz", specialty: "Cultural tours & heritage walks", years: 6, img: "/profiles/AteMariz.png" },
  { name: "Kuya Bryan", specialty: "Canyoneering & cliff diving", years: 5, img: "/profiles/KuyaBryan.png" },
  { name: "Ate Joy", specialty: "Wildlife & whale shark tours", years: 7, img: "/profiles/AteJoy.png" },
];

export default function AboutSection() {
  const [selected, setSelected] = useState<typeof guides[0] | null>(null);

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#e07b54]" />
              <span className="text-[#e07b54] text-xs font-medium tracking-widest uppercase">
                Who we are
              </span>
            </div>
            <h2 className="text-5xl font-light text-[#0f1c2e] mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Born in Cebu,
              <br />
              <em className="italic">proud of it</em>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              We're a small team of Cebuano locals who grew up swimming in these waters, climbing these mountains, and eating in these markets. We started Cebu Tours because we got tired of watching tourists have mediocre experiences in a place we know is extraordinary.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Every itinerary is designed by people who've done it a hundred times. We know when the sardine run peaks, where the thresher sharks surface at dawn, and which roadside lechon stall is worth the detour.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "7+", label: "Years operating" },
              { value: "1,900+", label: "Tours completed" },
              { value: "4.9 / 5", label: "Average rating" },
              { value: "100%", label: "Local guides" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-[#f5f9fb] rounded-2xl p-6">
                <div className="text-3xl font-light text-[#0f1c2e] mb-1" style={{ fontFamily: "var(--font-display)" }}>
                  {value}
                </div>
                <div className="text-xs text-gray-400">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Guides */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-light text-[#0f1c2e] mb-8" style={{ fontFamily: "var(--font-display)" }}>
            Meet your guides
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {guides.map((guide, i) => (
              <motion.div
                key={guide.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center cursor-pointer group"
                onClick={() => setSelected(guide)}
              >
                <div className="w-28 h-28 rounded-full mx-auto mb-3 overflow-hidden relative ring-2 ring-[#0a6e8a]/20 group-hover:ring-[#0a6e8a]/60 transition-all">
                  <Image
                    src={guide.img}
                    alt={guide.name}
                    fill
                    sizes="112px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="font-medium text-sm text-[#0f1c2e]">{guide.name}</div>
                <div className="text-xs text-gray-400 mt-0.5 leading-relaxed">{guide.specialty}</div>
                <div className="text-xs text-[#0a6e8a] mt-1">{guide.years} years experience</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-80 h-80 rounded-full overflow-hidden ring-4 ring-white shadow-2xl">
              <Image
                src={selected.img}
                alt={selected.name}
                fill
                sizes="320px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center text-white">
              <div className="font-medium text-lg">{selected.name}</div>
              <div className="text-sm text-white/70 mt-1">{selected.specialty}</div>
              <div className="text-sm text-[#0a6e8a] bg-white/90 rounded-full px-4 py-1 mt-2 inline-block">
                {selected.years} years experience
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="text-white/60 text-sm hover:text-white transition-colors mt-1"
            >
              Click anywhere to close
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}