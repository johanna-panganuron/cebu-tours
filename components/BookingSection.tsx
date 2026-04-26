"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { tours } from "@/lib/data";
import { BookingForm } from "@/types";

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingForm>();

  const onSubmit = async (data: BookingForm) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Booking submitted:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="booking" className="py-24 bg-[#0f1c2e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#e07b54]" />
              <span className="text-[#e07b54] text-xs font-medium tracking-widest uppercase">
                Ready to go?
              </span>
            </div>
            <h2
              className="text-5xl font-light text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Book your
              <br />
              <em className="italic text-[#7dd4e8]">adventure</em>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-10 max-w-sm">
              Send us your details and we'll get back to you within 24 hours with availability confirmation and a custom quote.
            </p>

            {/* Perks */}
            {[
              { icon: "✓", title: "Free cancellation", sub: "Up to 48 hours before departure" },
              { icon: "✓", title: "Small groups", sub: "Max 8–15 travelers per tour" },
              { icon: "✓", title: "Local guides only", sub: "Born and raised in Cebu" },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex items-start gap-4 mb-5">
                <div className="w-8 h-8 rounded-full bg-[#0a6e8a]/30 flex items-center justify-center text-[#7dd4e8] text-sm shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{title}</div>
                  <div className="text-xs text-white/40">{sub}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#0a6e8a]/30 flex items-center justify-center text-[#7dd4e8] text-2xl mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-xl text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  Booking request sent!
                </h3>
                <p className="text-white/50 text-sm mb-6">
                  We'll reach out within 24 hours to confirm your spot.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[#7dd4e8] text-sm underline underline-offset-4"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5"
              >
                {/* Name + Email */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Full name</label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Johanna Panganuron"
                      className={`w-full bg-white/8 border ${errors.name ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Email address</label>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
                      })}
                      type="email"
                      placeholder="you@example.com"
                      className={`w-full bg-white/8 border ${errors.email ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Phone number</label>
                  <input
                    {...register("phone", { required: "Phone is required" })}
                    placeholder="+63 949 128 0100"
                    className={`w-full bg-white/8 border ${errors.phone ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                {/* Tour Select */}
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Select a tour</label>
                  <select
                    {...register("tourId", { required: "Please select a tour" })}
                    className={`w-full bg-[#0f1c2e] border ${errors.tourId ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                  >
                    <option value="">Choose a tour...</option>
                    {tours.map((t) => (
                      <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                  </select>
                  {errors.tourId && <p className="text-red-400 text-xs mt-1">{errors.tourId.message}</p>}
                </div>

                {/* Date + Group */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Preferred date</label>
                    <input
                      {...register("date", { required: "Date is required" })}
                      type="date"
                      className={`w-full bg-white/8 border ${errors.date ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                      style={{ colorScheme: "dark" }}
                    />
                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Group size</label>
                    <input
                      {...register("groupSize", {
                        required: "Required",
                        min: { value: 1, message: "Min 1" },
                        max: { value: 20, message: "Max 20" },
                        valueAsNumber: true,
                      })}
                      type="number"
                      min={1}
                      max={20}
                      placeholder="2"
                      className={`w-full bg-white/8 border ${errors.groupSize ? "border-red-400" : "border-white/15"} rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0a6e8a] transition-colors`}
                    />
                    {errors.groupSize && <p className="text-red-400 text-xs mt-1">{errors.groupSize.message}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Special requests (optional)</label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    placeholder="Dietary needs, accessibility, questions..."
                    className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#0a6e8a] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#e07b54] text-white font-medium text-sm py-3.5 rounded-xl hover:bg-[#c9673e] transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send booking request"}
                </motion.button>

                <p className="text-center text-white/30 text-xs">
                  No payment required yet — we'll confirm availability first.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
