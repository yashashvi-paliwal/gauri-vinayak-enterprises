"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const contactItems = [
  {
    label: "Address",
    value: [
      "61, New Shiv Nagar, Nokha Road,",
      "Sec. No 4, Udaipur 313001, Raj.",
    ],
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C8441A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: "Hours",
    value: ["Mon – Sun", "7:00 AM – 10:30 PM", "All meals served daily"],
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C8441A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: ["+91 9784399288", "+91 8239999288"],
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C8441A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.45 5.45l1.65-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: ["gaurivinayakes@gmail.com"],
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C8441A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#1C1410] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — CTA copy */}
          <div className="flex flex-col justify-center">
            <FadeIn>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-5">
                Visit Us
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h2
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.1] tracking-tight text-white mb-6"
              >
                Come, share a
                <br />
                <em className="italic text-[#C8441A]">meal with us.</em>
              </h2>
            </FadeIn>
            <FadeIn delay={0.14}>
              <p className="text-[#9C8878] text-[15px] leading-[1.8] max-w-sm">
                Whether it&apos;s a quick breakfast, a hearty lunch or a
                leisurely dinner — our kitchen is open and our tables are always
                set with warmth.
              </p>
            </FadeIn>
          </div>

          {/* Right — info cards with stagger */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="bg-white/5 rounded-2xl p-6 border border-white/8 hover:border-[#C8441A]/30 hover:bg-white/8 transition-colors duration-300 cursor-default"
              >
                <div className="flex items-center gap-2 mb-3">
                  {item.icon}
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9C8878]">
                    {item.label}
                  </span>
                </div>
                {item.value.map((line, j) => {
                  const isTel = item.label === "Phone";
                  const isEmail = item.label === "Email";
                  const className = `text-[15px] leading-relaxed ${
                    j === 0
                      ? "text-white font-medium"
                      : j === item.value.length - 1 && item.value.length > 1
                        ? "text-[#9C8878] text-[13px]"
                        : "text-white"
                  }`;

                  if (isTel) {
                    const digits = line.replace(/\s+/g, "");
                    return (
                      <a key={j} href={`tel:${digits}`} className={`${className} hover:text-[#C8441A] transition-colors`}>
                        {line}
                      </a>
                    );
                  }
                  if (isEmail) {
                    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${line}`;
                    return (
                      <a key={j} href={gmailUrl} target="_blank" rel="noopener noreferrer" className={`${className} hover:text-[#C8441A] transition-colors`}>
                        {line}
                      </a>
                    );
                  }
                  return (
                    <p key={j} className={className}>
                      {line}
                    </p>
                  );
                })}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
