"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.7 }}
      className="bg-[#140E0A] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2"
          >
            <Image
              src="/gvlogo.png"
              alt="Gauri Vinayak Enterprises logo"
              width={32}
              height={32}
              className="object-contain"
            />
            <span style={{ fontFamily: "var(--font-playfair)" }} className="text-white/80 text-[14px] font-medium">
              Gauri Vinayak Enterprises
            </span>
          </motion.div>

          {/* Center */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#9C8878] text-[13px]"
          >
            &copy; {new Date().getFullYear()} All rights reserved. Pure vegetarian, always.
          </motion.p>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-3"
          >
            {[
              // {
              //   label: "Instagram",
              //   icon: (
              //     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              //       <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              //       <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              //       <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              //     </svg>
              //   ),
              // },
              {
                label: "WhatsApp",
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                ),
              },
            ].map((s) => (
              <motion.a
                key={s.label}
                href="#"
                aria-label={s.label}
                whileHover={{ scale: 1.15, y: -2 }}
                transition={{ duration: 0.2 }}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#9C8878] hover:text-white hover:border-[#C8441A]/50 transition-colors"
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
