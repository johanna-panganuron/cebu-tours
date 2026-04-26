"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 60));

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="13" stroke="#0a6e8a" strokeWidth="2"/>
            <path d="M6 16 Q10 10 14 14 Q18 18 22 12" stroke="#0a6e8a" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M10 20 Q14 15 18 18" stroke="#e07b54" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
          <span
            className={`text-xl font-semibold tracking-wide ${scrolled ? "text-[#0f1c2e]" : "text-white"}`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            Cebu Tours
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {["Tours", "Destinations", "About", "Testimonials"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium tracking-wide hover:opacity-70 transition-opacity ${
                scrolled ? "text-[#0f1c2e]" : "text-white"
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-[#e07b54] text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-[#c9673e] transition-colors"
          >
            Book Now
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? "bg-[#0f1c2e]" : "bg-white"}`} />
          <div className={`w-4 h-0.5 transition-all ${scrolled ? "bg-[#0f1c2e]" : "bg-white"}`} />
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4"
        >
          {["Tours", "Destinations", "About", "Testimonials"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-[#0f1c2e]"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-[#e07b54] text-white text-sm font-medium px-5 py-2 rounded-full text-center"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
