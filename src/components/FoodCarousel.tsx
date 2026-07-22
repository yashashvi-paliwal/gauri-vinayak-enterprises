"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import FadeIn from "./FadeIn";

// aspect controls the natural height of each card — vary these for masonry feel
const foods = [
  { src: "/foodImages/cholepuri.jpg",   name: "Chole Puri",     tag: "Breakfast", aspect: "aspect-[4/3]"  },
  { src: "/foodImages/daalimage.jpg",   name: "Dal Tadka",      tag: "Main",      aspect: "aspect-[3/4]"  },
  { src: "/foodImages/gulabJamun.jpg",  name: "Gulab Jamun",    tag: "Dessert",   aspect: "aspect-square" },
  { src: "/foodImages/pakodeImage.jpg", name: "Pakode",         tag: "Snack",     aspect: "aspect-[3/4]"  },
  { src: "/foodImages/chai.jpg",        name: "Masala Chai",    tag: "Beverage",  aspect: "aspect-[3/4]"  },
  { src: "/foodImages/idlisambhar.jpg", name: "Idli Sambar",    tag: "Breakfast", aspect: "aspect-[4/3]"  },
  { src: "/foodImages/paneerImage.jpg", name: "Paneer Masala",  tag: "Main",      aspect: "aspect-[4/3]"  },
  { src: "/foodImages/pulavImage.jpg",  name: "Veg Pulav",      tag: "Rice",      aspect: "aspect-square" },
  { src: "/foodImages/kheer.jpg",       name: "Kheer",          tag: "Dessert",   aspect: "aspect-[3/4]"  },
  { src: "/foodImages/dosa.jpg",        name: "Masala Dosa",    tag: "Breakfast", aspect: "aspect-[4/3]"  },
  { src: "/foodImages/kadiImage.jpg",   name: "Kadhi Pakora",   tag: "Main",      aspect: "aspect-square" },
  { src: "/foodImages/shrikand.jpg",    name: "Shrikhand",      tag: "Dessert",   aspect: "aspect-[4/3]"  },
  { src: "/foodImages/khaman.jpg",      name: "Khaman",         tag: "Snack",     aspect: "aspect-[3/4]"  },
  { src: "/foodImages/upma.jpg",        name: "Upma",           tag: "Breakfast", aspect: "aspect-square" },
  { src: "/foodImages/raiata.jpg",      name: "Raita",          tag: "Side",      aspect: "aspect-[4/3]"  },
  { src: "/foodImages/lemon tea.jpg",   name: "Lemon Tea",      tag: "Beverage",  aspect: "aspect-[3/4]"  },
  { src: "/pohaImage.jpg",              name: "Poha",           tag: "Breakfast", aspect: "aspect-[4/3]"  },
  { src: "/thaliImage.jpg",             name: "Thali",          tag: "Main",      aspect: "aspect-[3/4]"  },
];



export default function FoodCarousel() {
  return (
    <section className="bg-[#F5F0E8] py-16 lg:py-28">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-10 md:mb-16">
        <div className="text-center">
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-3">
              From Our Kitchen
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-3xl sm:text-4xl md:text-[3.5rem] font-bold leading-[1.05] tracking-tight text-[#1C1410]"
            >
              Every dish,{" "}
              <em className="italic text-[#C8441A]">a little story.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.14}>
            <p className="text-[#6B5B4E] text-[15px] mt-3 leading-relaxed">
              A glimpse into the flavours we craft fresh, every single day.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Masonry — CSS columns layout, no clipping */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="columns-2 sm:columns-3 lg:columns-4"
          style={{ columnGap: "14px" }}
        >
          {foods.map((food, i) => (
            <motion.div
              key={food.src}
              className="break-inside-avoid mb-3.5"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: Math.min(i * 0.055, 0.48),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className={`relative ${food.aspect} rounded-2xl overflow-hidden group cursor-pointer`}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                {/* Image */}
                <Image
                  src={food.src}
                  alt={food.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1410]/80 via-[#1C1410]/15 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Name + subtitle */}
                <div className="absolute bottom-0 left-0 right-0 px-3.5 pb-3.5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <p
                    style={{ fontFamily: "var(--font-playfair)" }}
                    className="text-white font-semibold leading-snug text-[14px] sm:text-[16px] drop-shadow"
                  >
                    {food.name}
                  </p>
                  <p className="text-white/55 text-[10px] mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    Pure vegetarian · Made fresh daily
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom link */}
      <FadeIn delay={0.1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-10 text-center">
          <p className="text-[13px] text-[#9C8878]">
            And many more — explore the full{" "}
            <a
              href="#menu"
              className="text-[#C8441A] font-semibold hover:underline underline-offset-2 transition-all"
            >
              menu below ↓
            </a>
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
