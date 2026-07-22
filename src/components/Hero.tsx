"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-[#F5F0E8] pt-[64px] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div className="relative">
            {/* Watermark logo — faded behind all text, mobile only */}
            <div className="lg:hidden absolute inset-0 flex items-center justify-center pointer-events-none select-none -z-0">
              <div className="relative w-72 h-72 opacity-[0.28]">
                <Image
                  src="/gvlogo.png"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* All text content sits above the watermark */}
            <div className="relative z-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#1C1410]/20 text-[#1C1410]/70 text-[12px] font-medium tracking-widest uppercase mb-7"
            >
              {/* snowflake-like icon */}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1v10M1 6h10M2.5 2.5l7 7M9.5 2.5l-7 7"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              100% Pure Vegetarian
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl md:text-[4.5rem] lg:text-[5.5rem] font-semibold leading-[1.02] tracking-tight text-[#1C1410] mb-0"
            >
              Gauri Vinayak
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-5xl md:text-[4.5rem] lg:text-[5.5rem] font-semibold italic leading-[1.15] text-[#C8441A] mb-7"
            >
              Enterprises
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="text-[#6B5B4E] text-[15px] leading-relaxed max-w-sm mb-5"
            >
              A pure vegetarian kitchen serving authentic, heartfelt breakfast,
              lunch, and dinner—crafted with tradition, prepared with the
              highest standards of hygiene, and seasoned with love.
            </motion.p>

            {/* Founder */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="flex items-center gap-4 mb-9"
            >
              <div className="w-10 h-[1px] bg-[#1C1410]/25 flex-shrink-0" />
              <div>
                <p
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-[22px] font-semibold italic text-[#1C1410] leading-snug"
                >
                  Monika Nitin Paliwal
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9C8878] font-medium mt-0.5">
                  Founder &amp; Owner
                </p>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-14"
            >
              <Link
                href="#menu"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C8441A] hover:bg-[#A8381A] text-white text-[14px] font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#C8441A]/25 active:scale-95"
              >
                View Menu
              </Link>
              <Link
                href="#preorder"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#1C1410]/25 text-[#1C1410] text-[14px] font-semibold hover:bg-[#1C1410]/5 transition-all duration-200 active:scale-95"
              >
                Pre-order Meal
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-10"
            >
              {[
                { num: "5+", label: "Years of Taste" },
                { num: "100%", label: "Veg. Only" },
                { num: "100%", label: "Hygeine" },
              ].map((s) => (
                <div key={s.label}>
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-[28px] font-bold text-[#1C1410] leading-none mb-0.5"
                  >
                    {s.num}
                  </p>
                  <p className="text-[11px] text-[#9C8878] font-medium uppercase tracking-widest">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
            </div>
          </div>

          {/* Right — Image with floating card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[3/4] max-w-xs lg:max-w-sm mx-auto">
              <Image
                src="/daalbaati.jpg"
                alt="Dal Baati — traditional Rajasthani dish"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
