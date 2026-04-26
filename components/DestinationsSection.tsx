"use client";

import { motion, Variants } from "framer-motion";
import dynamic from "next/dynamic";
import { categoryColors, categoryLabels } from "@/lib/data";

const DestinationsMap = dynamic(() => import("./DestinationsMap"), { ssr: false });

const legendItems = Object.entries(categoryLabels);

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

export default function DestinationsSection() {
  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="flex items-center gap-3 mb-4"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 40 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-px bg-[#e07b54]"
          />
          <span className="text-[#e07b54] text-xs font-medium tracking-widest uppercase">
            Where we go
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              className="text-5xl font-light text-[#0f1c2e] mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Destinations
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.2}
              className="text-gray-500 text-sm max-w-md leading-relaxed"
            >
              From the northern tip of Malapascua to the southern shores of Oslob — click any pin to explore.
            </motion.p>
          </div>

          {/* Legend */}
          <motion.div
            className="flex flex-wrap gap-3"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
          >
            {legendItems.map(([key, label], i) => (
              <motion.div
                key={key}
                className="flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.3 }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: categoryColors[key] }}
                />
                <span className="text-xs text-gray-500">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
        >
          <DestinationsMap />
        </motion.div>

      </div>
    </section>
  );
}