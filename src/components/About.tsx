import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="bg-[#F5F0E8] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left — stacked images */}
          <FadeIn direction="right">
            {/* Desktop: overlapping stacked layout. Mobile: simple stacked */}
            <div
              className="hidden md:block relative w-full"
              style={{ height: "520px" }}
            >
              {/* Poha — top-left */}
              <div className="absolute top-0 left-0 rounded-2xl overflow-hidden shadow-lg w-[55%] aspect-square">
                <Image
                  src="/pohaImage.jpg"
                  alt="Poha — traditional Indian breakfast"
                  fill
                  className="object-cover"
                  sizes="30vw"
                />
              </div>
              {/* Thali — bottom-right */}
              <div className="absolute bottom-0 right-0 rounded-2xl overflow-hidden shadow-2xl border-[6px] border-[#F5F0E8] w-[55%] aspect-square">
                <Image
                  src="/thaliImage.jpg"
                  alt="Indian vegetarian thali platter"
                  fill
                  className="object-cover"
                  sizes="30vw"
                />
              </div>
              {/* Dot grid */}
              <div
                className="absolute top-[44%] left-[38%] w-20 h-20 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #C8441A 1.5px, transparent 1.5px)",
                  backgroundSize: "10px 10px",
                }}
              />
            </div>


          </FadeIn>

          {/* Right — text */}
          <div className="flex flex-col">
            <FadeIn delay={0.05}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-4">
                Our Story
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h2
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.1] tracking-tight text-[#1C1410] mb-2"
              >
                Rooted in tradition,
              </h2>
              <h2
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-4xl md:text-[3.5rem] lg:text-[4rem] font-bold italic leading-[1.15] tracking-tight text-[#C8441A] mb-7"
              >
                plated with love.
              </h2>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p className="text-[#6B5B4E] text-[15px] leading-[1.8] mb-4">
                Gauri Vinayak Enterprises began as a small family kitchen
                serving devotees and travellers with simple, honest, sattvic
                meals. Today, we&apos;ve grown into a beloved canteen — yet the
                recipes, spices, and warmth remain untouched by time.
              </p>
            </FadeIn>

            <FadeIn delay={0.22}>
              <p className="text-[#6B5B4E] text-[15px] leading-[1.8] mb-10">
                Every dish is prepared fresh, using traditional stone-ground
                masalas, farm-fresh vegetables and cold-pressed oils. No onion,
                no garlic on request. No compromises, ever.
              </p>
            </FadeIn>

            {/* Two pillars */}
            <FadeIn delay={0.28}>
              <div className="flex gap-0 border-t border-[#1C1410]/12">
                <div className="flex-1 pt-6 pr-6 border-r border-[#1C1410]/12">
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-[20px] font-semibold text-[#1C1410] mb-1"
                  >
                    Pure Sattvic
                  </p>
                  <p className="text-[13px] text-[#9C8878]">
                    Sourced with intention
                  </p>
                </div>
                <div className="flex-1 pt-6 pl-6">
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-[20px] font-semibold text-[#1C1410] mb-1"
                  >
                    Slow Cooked
                  </p>
                  <p className="text-[13px] text-[#9C8878]">Never microwaved</p>
                </div>
              </div>
            </FadeIn>

            {/* Owner signature */}
            <FadeIn delay={0.34}>
              <div className="flex items-center gap-4 pt-8 mt-2">
                <div className="w-10 h-[1px] bg-[#1C1410]/20" />
                <div>
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-[18px] font-semibold italic text-[#1C1410]"
                  >
                    Monika Nitin Paliwal
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-[#9C8878] font-medium">
                    Founder &amp; Owner
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
