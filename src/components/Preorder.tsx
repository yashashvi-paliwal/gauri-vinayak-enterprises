import FadeIn from "./FadeIn";

const steps = [
  {
    num: "01",
    title: "Call Us",
    desc: "Ring us before 9 AM to reserve your thali for lunch or dinner the same day.",
  },
  {
    num: "02",
    title: "Confirm Your Meal",
    desc: "Tell us your preference — Breakfast, Lunch, or Dinner — and any special requests.",
  },
  {
    num: "03",
    title: "Show Up & Eat",
    desc: "Your meal will be hot, fresh and waiting for you. No waiting, no hassle.",
  },
];

export default function Preorder() {
  return (
    <section id="preorder" className="bg-[#EDE7D9] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-4">
              Pre-order Your Meal
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold text-[#1C1410] leading-[1.1] tracking-tight mb-5"
            >
              Your meal,{" "}
              <em className="italic text-[#C8441A]">ready and waiting.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.14}>
            <p className="text-[#6B5B4E] text-[15px] leading-[1.8]">
              Skip the queue. Just give us a call and we&apos;ll have your thali
              hot, fresh and ready when you arrive.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — steps */}
          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.1} direction="right">
                <div className="flex gap-5 items-start group">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full border-2 border-[#C8441A]/30 flex items-center justify-center group-hover:border-[#C8441A] group-hover:bg-[#C8441A] transition-all duration-300">
                    <span
                      style={{ fontFamily: "var(--font-playfair)" }}
                      className="text-[20px] font-bold text-[#C8441A] group-hover:text-white transition-colors duration-300"
                    >
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <p
                      style={{ fontFamily: "var(--font-playfair)" }}
                      className="text-[18px] font-semibold text-[#1C1410] mb-1"
                    >
                      {step.title}
                    </p>
                    <p className="text-[14px] text-[#6B5B4E] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Right — call CTA card */}
          <FadeIn delay={0.15} direction="left">
            <div className="bg-[#1C1410] rounded-3xl p-8 lg:p-10 flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-3">
                  Book via Call
                </p>
                <h3
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-[28px] font-semibold text-white leading-snug mb-2"
                >
                  One call is all it takes.
                </h3>
                <p className="text-[#9C8878] text-[14px] leading-relaxed">
                  Our kitchen is open every day. Call us to reserve your meal
                  and we&apos;ll take care of the rest.
                </p>
              </div>

              {/* Phone number — big and tappable */}
              <a
                href="tel:+919784399288"
                className="flex items-center gap-4 bg-white/8 hover:bg-white/12 border border-white/10 hover:border-[#C8441A]/40 rounded-2xl px-6 py-4 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-full bg-[#C8441A]/15 flex items-center justify-center flex-shrink-0">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8441A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.45 5.45l1.65-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] text-[#9C8878] uppercase tracking-wider mb-0.5">
                    Call us at
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-white text-[22px] font-semibold group-hover:text-[#C8441A] transition-colors duration-200"
                  >
                    +91 9784399288
                  </p>
                </div>
              </a>

              {/* Info pills */}
              <div className="flex flex-wrap gap-2">
                {["Mon – Sun", "7 AM – 10:30 PM", "100% Pure Veg"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-white/6 border border-white/10 text-[#9C8878] text-[12px] font-medium"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              {/* WhatsApp link */}
              <a
                href="https://wa.me/919784399288"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] text-[#9C8878] hover:text-white transition-colors duration-200"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                Or message us on WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
