"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah K.",
    country: "United States",
    tour: "Kawasan Falls Canyoneering",
    text: "The 15m cliff jump was terrifying but the guide made me feel so safe. Kawasan Falls at the end was unreal — turquoise like a postcard. Best day of my trip to the Philippines.",
    rating: 5,
  },
  {
    name: "Marco D.",
    country: "Italy",
    tour: "Malapascua Thresher Shark Dive",
    text: "We saw six thresher sharks in one morning dive at Monad Shoal. I've dived all over the world and this is genuinely one of the top five experiences of my life. Unbelievable.",
    rating: 5,
  },
  {
    name: "Yuki T.",
    country: "Japan",
    tour: "Whale Shark Watching & Tumalog Falls",
    text: "The whale sharks were so gentle and huge — I cried in my snorkel mask. The guide was incredibly respectful of the animals and made sure we kept our distance. Highly recommend.",
    rating: 5,
  },
  {
    name: "Ana R.",
    country: "Brazil",
    tour: "Bantayan Island Escape",
    text: "Bantayan felt like Bali 20 years ago — no crowds, perfect white sand. The Virgin Island trip was stunning. I extended my stay by three days because I couldn't leave.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#e07b54]" />
            <span className="text-[#e07b54] text-xs font-medium tracking-widest uppercase">
              Traveler stories
            </span>
          </div>
          <h2 className="text-5xl font-light text-[#0f1c2e]" style={{ fontFamily: "var(--font-display)" }}>
            What they said
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-6"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 italic" style={{ fontFamily: "var(--font-display)" }}>
                "{t.text}"
              </p>
              <div className="border-t border-gray-100 pt-4">
                <div className="font-medium text-sm text-[#0f1c2e]">{t.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{t.country}</div>
                <div className="text-xs text-[#0a6e8a] mt-1">{t.tour}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
