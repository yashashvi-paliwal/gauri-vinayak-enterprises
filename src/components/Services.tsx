import FadeIn from "./FadeIn";

const services = [
  { icon: "🎉", title: "Party & Events" },
  { icon: "🍽️", title: "Catering Services" },
  { icon: "🏨", title: "Housekeeping" },
  { icon: "🤝", title: "Hospitality" },
  { icon: "🛎️", title: "Customised Orders" },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#EDE7D9] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-14">
          <div>
            <FadeIn>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-4">
                Beyond the Canteen
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h2
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold text-[#1C1410] leading-[1.1] tracking-tight"
              >
                We do more than
                <br />
                <em className="italic text-[#C8441A]">just cook.</em>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.14}>
            <p className="text-[#6B5B4E] text-[15px] leading-[1.8]">
              Gauri Vinayak Enterprises deals in all types of catering services,
              housekeeping, hospitality and much more. Whether it&apos;s a small
              family gathering or a large corporate event — we&apos;ve got you covered.
            </p>
          </FadeIn>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-6 border border-[#1C1410]/8 hover:border-[#C8441A]/30 hover:shadow-md transition-all duration-300 group h-full">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-[19px] font-semibold text-[#1C1410] group-hover:text-[#C8441A] transition-colors duration-200"
                >
                  {s.title}
                </h3>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA banner */}
        <FadeIn delay={0.2}>
          <div className="mt-10 bg-[#1C1410] rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-white text-[20px] font-semibold mb-1"
              >
                Planning an event or need catering?
              </p>
              <p className="text-[#9C8878] text-[13px]">
                Call us and we&apos;ll customise everything to your needs.
              </p>
            </div>
            <a
              href="tel:+919784399288"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8441A] hover:bg-[#A8381A] text-white text-[14px] font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#C8441A]/30"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.45 5.45l1.65-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              +91 97843 99288
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
