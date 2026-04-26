"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0f1c2e]">
      {/* Animated SVG Ocean Background */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <style>{`
              @keyframes wave1 { 0%,100%{d:path("M0 600 Q180 540 360 580 Q540 620 720 570 Q900 520 1080 560 Q1260 600 1440 550 L1440 900 L0 900Z")} 50%{d:path("M0 620 Q180 570 360 600 Q540 630 720 590 Q900 550 1080 580 Q1260 610 1440 570 L1440 900 L0 900Z")} }
              @keyframes wave2 { 0%,100%{d:path("M0 680 Q200 640 400 670 Q600 700 800 660 Q1000 620 1200 655 Q1360 680 1440 650 L1440 900 L0 900Z")} 50%{d:path("M0 660 Q200 620 400 655 Q600 690 800 650 Q1000 610 1200 640 Q1360 665 1440 635 L1440 900 L0 900Z")} }
              @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
              @keyframes shimmer { 0%,100%{opacity:0.4} 50%{opacity:0.8} }
            `}</style>
          </defs>

          {/* Deep ocean gradient layers */}
          <rect width="1440" height="900" fill="#0a2240"/>
          <rect width="1440" height="900" fill="url(#deepGrad)"/>
          <defs>
            <linearGradient id="deepGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#081828"/>
              <stop offset="60%" stopColor="#0a3050"/>
              <stop offset="100%" stopColor="#0a6e8a" stopOpacity="0.6"/>
            </linearGradient>
          </defs>

          {/* Stars/sparkles */}
          {[
            [120,80],[280,40],[450,120],[600,60],[780,90],[950,35],[1100,75],[1280,50],
            [200,160],[500,140],[850,110],[1350,130],[70,220],[680,200],[1200,180]
          ].map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r="1.5" fill="white" opacity="0.6"
              style={{ animation: `shimmer ${2 + (i % 3)}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
            />
          ))}

          {/* Islands silhouettes */}
          <g opacity="0.5">
            <ellipse cx="300" cy="520" rx="120" ry="25" fill="#0a3050"/>
            <path d="M220 520 Q300 440 380 520Z" fill="#0d3d60"/>
            <path d="M250 520 Q310 460 360 520Z" fill="#0a5070"/>
          </g>
          <g opacity="0.4">
            <ellipse cx="1150" cy="500" rx="90" ry="20" fill="#0a3050"/>
            <path d="M1090 500 Q1150 430 1210 500Z" fill="#0d3d60"/>
          </g>

          {/* Animated ocean waves */}
          <path style={{ animation: "wave2 7s ease-in-out infinite" }}
            d="M0 680 Q200 640 400 670 Q600 700 800 660 Q1000 620 1200 655 Q1360 680 1440 650 L1440 900 L0 900Z"
            fill="#0a4060" opacity="0.8"/>
          <path style={{ animation: "wave1 5s ease-in-out infinite" }}
            d="M0 600 Q180 540 360 580 Q540 620 720 570 Q900 520 1080 560 Q1260 600 1440 550 L1440 900 L0 900Z"
            fill="#0a5878" opacity="0.7"/>

          {/* Sun/moon glow */}
          <circle cx="720" cy="280" r="80" fill="#e07b54" opacity="0.12"/>
          <circle cx="720" cy="280" r="50" fill="#f0a060" opacity="0.15"/>
          <circle cx="720" cy="280" r="30" fill="#ffd080" opacity="0.2"/>

          {/* Flying bird silhouettes */}
          <g style={{ animation: "float 4s ease-in-out infinite" }} opacity="0.6">
            <path d="M400 250 Q410 242 420 250" stroke="white" strokeWidth="1.5" fill="none"/>
            <path d="M425 248 Q435 240 445 248" stroke="white" strokeWidth="1.5" fill="none"/>
          </g>
          <g style={{ animation: "float 5s ease-in-out infinite", animationDelay: "1s" }} opacity="0.4">
            <path d="M800 200 Q812 192 824 200" stroke="white" strokeWidth="1.5" fill="none"/>
          </g>
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-[#e07b54]" />
            <span className="text-[#e07b54] text-sm font-medium tracking-widest uppercase">
              Pearl of the South
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="text-6xl md:text-8xl font-light text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Discover
            <br />
            <em className="italic text-[#7dd4e8]">Wild Cebu</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/70 text-lg font-light leading-relaxed mb-10 max-w-lg"
          >
            From swimming with whale sharks in Oslob to cliff-jumping through Kawasan Falls — Cebu holds adventures that stay with you forever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#tours"
              className="bg-[#e07b54] text-white px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-[#c9673e] transition-colors text-center"
            >
              Explore All Tours
            </a>
            <a
              href="#destinations"
              className="border border-white/30 text-white px-8 py-4 rounded-full font-medium text-sm tracking-wide hover:bg-white/10 transition-colors text-center"
            >
              View Destinations Map
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 grid grid-cols-3 gap-6 max-w-sm"
        >
          {[
            { value: "6+", label: "Curated tours" },
            { value: "4.9★", label: "Average rating" },
            { value: "1,900+", label: "Happy travelers" },
          ].map(({ value, label }) => (
            <div key={label} className="text-white">
              <div className="text-2xl font-semibold text-[#7dd4e8]" style={{ fontFamily: "var(--font-display)" }}>
                {value}
              </div>
              <div className="text-xs text-white/50 mt-0.5 font-light">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
