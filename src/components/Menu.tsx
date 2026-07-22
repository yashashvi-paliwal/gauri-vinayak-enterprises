"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

const menuCategories = [
  {
    id: "breakfast",
    label: "Breakfast",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M4.93 4.93l2.83 2.83M2 12h4M4.93 19.07l2.83-2.83M12 22v-4M19.07 19.07l-2.83-2.83M22 12h-4M19.07 4.93l-2.83 2.83" />
      </svg>
    ),
    items: [
      {
        name: "Poha",
        desc: "Flattened rice tempered with mustard seeds, curry leaves, and crunchy peanuts.",
      },
      {
        name: "Upma",
        desc: "Savory semolina porridge cooked with ghee, vegetables, and aromatic spices.",
      },
      {
        name: "Idli Sambar",
        desc: "Soft steamed rice cakes served with traditional lentil sambar and fresh coconut chutney.",
      },
      {
        name: "Sandwich",
        desc: "Delicious masala and plain vegetable sandwiches, freshly prepared.",
      },
      {
        name: "Bread Butter",
        desc: "Classic lightly toasted bread slices served with premium butter.",
      },
      {
        name: "Bread Jam",
        desc: "Sweet and simple bread slices with fruit jam spread.",
      },
      {
        name: "Paratha",
        desc: "Choice of Aloo, Gobhi, Pyaz or Mooli stuffed flatbreads served with curd.",
      },
      {
        name: "Pakoda",
        desc: "Crispy vegetable fritters served hot with tangy mint chutney.",
      },
      {
        name: "Aloo Bada",
        desc: "Deep fried potato dumplings with a spiced gram flour coating.",
      },
      {
        name: "Samosa",
        desc: "Flaky pastry filled with spiced potatoes and peas.",
      },
      {
        name: "Bread Bada",
        desc: "Bread slices stuffed with masala potatoes and batter fried.",
      },
      {
        name: "Puri Bhaji",
        desc: "Fluffy deep fried puri served with a light potato sabzi.",
      },
      {
        name: "Khaman",
        desc: "Soft steamed gram flour cake — available in yellow & white.",
      },
      {
        name: "Fried Idli",
        desc: "Crispy pan-fried idlis tossed with spices and curry leaves.",
      },
      {
        name: "Chilla",
        desc: "Savory gram flour pancakes seasoned with cumin and green chilli.",
      },
    ],
  },
  {
    id: "maincourse",
    label: "Main Course",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 11l19-9-9 19-2-8-8-2z" />
      </svg>
    ),
    items: [
      {
        name: "Chana Dal",
        desc: "Split chickpeas slow cooked with aromatic whole spices.",
      },
      {
        name: "Tuvar Dal",
        desc: "Classic pigeon pea lentils tempered with cumin and ghee.",
      },
      {
        name: "Moong Dal Chilka",
        desc: "Split green gram with skin, lightly spiced and wholesome.",
      },
      {
        name: "Moong Dal Dhuli",
        desc: "Washed yellow moong dal cooked smooth with mild tempering.",
      },
      {
        name: "Dal Mix",
        desc: "A flavorful blend of assorted lentils cooked together.",
      },
      {
        name: "Dal Makhani",
        desc: "Creamy black lentils slow cooked overnight with butter and cream.",
      },
      {
        name: "Chole",
        desc: "Spiced chickpeas in a tangy tomato-onion masala gravy.",
      },
      {
        name: "Rajma",
        desc: "Slow-cooked red kidney beans in rich tomato gravy.",
      },
      {
        name: "Kadhi",
        desc: "Yoghurt and gram flour curry with crispy pakora dumplings.",
      },
    ],
  },
  {
    id: "vegetable",
    label: "Vegetable",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-6 8-13a8 8 0 0 0-16 0c0 7 8 13 8 13z" />
      </svg>
    ),
    items: [
      {
        name: "Gatte ki Sabzi",
        desc: "Rajasthani gram flour dumplings in tangy yoghurt gravy.",
      },
      {
        name: "Kofta Curry",
        desc: "Soft vegetable balls simmered in a rich onion-tomato gravy.",
      },
      {
        name: "Sev Tamatar",
        desc: "Crunchy sev with tangy tomatoes — a Rajasthani classic.",
      },
      {
        name: "Aloo Pyaz",
        desc: "Potato and onion stir fry with simple spices.",
      },
      {
        name: "Aloo Tamatar",
        desc: "Potato chunks in a light tomato-based gravy.",
      },
      {
        name: "Aloo Matar",
        desc: "Peas and potatoes cooked in a mild masala.",
      },
      {
        name: "Aloo Gobhi",
        desc: "Cauliflower and potato dry sabzi with turmeric and spices.",
      },
      {
        name: "Aloo Palak",
        desc: "Spinach and potato curry with ginger and cumin.",
      },
      {
        name: "Mix Veg",
        desc: "Seasonal vegetables cooked in traditional masala gravy.",
      },
      {
        name: "Lauki Tamatar",
        desc: "Bottle gourd with tomatoes in a light, digestive curry.",
      },
      {
        name: "Lauki Fry",
        desc: "Thinly sliced bottle gourd stir fried with mild spices.",
      },
      {
        name: "Bhindi",
        desc: "Okra stir fried with onions and spices till crisp.",
      },
      {
        name: "Aloo Methi",
        desc: "Fenugreek leaves cooked with potatoes — earthy & nutritious.",
      },
      {
        name: "Palak Tamatar",
        desc: "Fresh spinach with tomatoes in a simple tempered gravy.",
      },
      {
        name: "Palak Paneer",
        desc: "Cottage cheese in a vibrant spinach puree gravy.",
      },
      {
        name: "Matar Paneer",
        desc: "Paneer and green peas in a creamy tomato gravy.",
      },
      {
        name: "Shahi Paneer",
        desc: "Rich creamy gravy of cashews, cream & aromatic spices.",
      },
      {
        name: "Kadai Paneer",
        desc: "Paneer with peppers in a robust kadai masala.",
      },
      {
        name: "Malai Kofta",
        desc: "Soft paneer koftas in a rich, mild cream-based gravy.",
      },
      { name: "Tinda", desc: "Round gourd cooked with onion and spices." },
      {
        name: "Karela",
        desc: "Bitter gourd stir fried with spices and caramelised onions.",
      },
      {
        name: "Arvi Ratalu",
        desc: "Taro and yam cooked in a dry spiced masala.",
      },
      {
        name: "Jeera Aloo",
        desc: "Potatoes stir fried with cumin seeds and fresh coriander.",
      },
      { name: "Dahi Aloo", desc: "Potatoes in a tangy yoghurt based gravy." },
      {
        name: "Seasonal Veg",
        desc: "Chef's choice of the freshest seasonal vegetable of the day.",
      },
    ],
  },
  {
    id: "rice",
    label: "Rice",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    items: [
      { name: "Plain Rice", desc: "Steamed basmati rice — simple and light." },
      {
        name: "Jeera Rice",
        desc: "Basmati rice tempered with cumin seeds and ghee.",
      },
      {
        name: "Matar Pulav",
        desc: "Fragrant rice cooked with green peas and whole spices.",
      },
      {
        name: "Corn Pulav",
        desc: "Sweet corn kernels with basmati rice and mild spices.",
      },
      {
        name: "Veg Pulav",
        desc: "Mixed vegetables layered with fragrant basmati rice.",
      },
      {
        name: "Gatte ka Pulav",
        desc: "Rice cooked with gram flour dumplings — Rajasthani style.",
      },
      {
        name: "Pakoda Pulav",
        desc: "Rice tossed with crispy gram flour fritters.",
      },
      {
        name: "Dal Chawal Khichdi",
        desc: "Comforting one-pot rice and lentil khichdi with ghee.",
      },
    ],
  },
  {
    id: "bread",
    label: "Bread",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h.5l-.5 12h12l-.5-12H18a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
      </svg>
    ),
    items: [
      {
        name: "Chapati",
        desc: "Soft whole wheat flatbread made fresh on the tawa.",
      },
      {
        name: "Puri",
        desc: "Fluffy deep fried whole wheat bread — light and airy.",
      },
      {
        name: "Paratha",
        desc: "Layered whole wheat flatbread cooked with ghee.",
      },
    ],
  },
  {
    id: "sweet",
    label: "Sweet",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
    items: [
      {
        name: "Gulab Jamun",
        desc: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup.",
      },
      {
        name: "Rasgulla",
        desc: "Light and spongy cottage cheese balls in sugar syrup.",
      },
      {
        name: "Kheer",
        desc: "Creamy rice pudding slow cooked with milk and cardamom.",
      },
      {
        name: "Shrikhand",
        desc: "Strained yoghurt sweetened with sugar — seasonal special.",
      },
      {
        name: "Aam Ras",
        desc: "Fresh mango pulp dessert — seasonal summer special.",
      },
      {
        name: "Ice Cream",
        desc: "Chilled creamy ice cream in assorted flavors.",
      },
      {
        name: "Lapsi",
        desc: "Cracked wheat sweet cooked with jaggery and ghee.",
      },
      {
        name: "Besan Barfi",
        desc: "Gram flour fudge sweetened with sugar and flavored with cardamom.",
      },
      {
        name: "Sweet Yellow Rice",
        desc: "Fragrant saffron rice with dry fruits and sugar.",
      },
      {
        name: "Suji Halwa",
        desc: "Semolina pudding roasted in ghee with sugar and dry fruits.",
      },
    ],
  },
  {
    id: "beverage",
    label: "Beverage",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
    items: [
      {
        name: "Chai (Tea)",
        desc: "Classic Indian masala chai brewed with ginger and spices.",
      },
      { name: "Coffee", desc: "Hot brewed coffee served fresh." },
      { name: "Green Tea", desc: "Light and refreshing green tea." },
      { name: "Lemon Tea", desc: "Tangy lemon tea — hot or cold." },
      { name: "Milk", desc: "Fresh warm milk served plain or with turmeric." },
    ],
  },
  {
    id: "soup",
    label: "Soup",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a10 10 0 0 1 10 10H2A10 10 0 0 1 12 2z" />
        <path d="M7 22h10" />
        <path d="M12 12v10" />
      </svg>
    ),
    items: [
      {
        name: "Tomato Soup",
        desc: "Fresh tomato soup with cream and croutons.",
      },
      {
        name: "Hot & Sour Soup",
        desc: "Tangy and spicy vegetable soup with a bold finish.",
      },
    ],
  },
  {
    id: "extra",
    label: "Extra",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
    items: [
      {
        name: "Chole Bhature",
        desc: "Spiced chickpeas served with puffy deep fried bhatura.",
      },
      {
        name: "Pav Bhaji",
        desc: "Spiced mashed vegetable bhaji served with buttered pav.",
      },
    ],
  },
  {
    id: "curd",
    label: "Curd & Raita",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 2h8l1 8a5 5 0 0 1-10 0L8 2z" />
        <path d="M6 22h12" />
        <path d="M12 18v4" />
      </svg>
    ),
    items: [
      {
        name: "Plain Curd",
        desc: "Freshly set smooth curd — cooling and wholesome.",
      },
      {
        name: "Chaach (Buttermilk)",
        desc: "Chilled spiced buttermilk with roasted cumin.",
      },
      {
        name: "Boondi Raita",
        desc: "Crispy boondi in spiced yoghurt with coriander.",
      },
      {
        name: "Mix Veg Raita",
        desc: "Diced fresh vegetables folded into chilled yoghurt.",
      },
    ],
  },
];

export default function Menu() {
  const [activeId, setActiveId] = useState("breakfast");
  const activeCategory = menuCategories.find((c) => c.id === activeId)!;

  return (
    <section id="menu" className="bg-[#F5F0E8] py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8441A] mb-4">
              The Menu
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl md:text-[3.5rem] lg:text-[4.5rem] font-bold tracking-tight text-[#1C1410] leading-[1.02]"
            >
              From dawn to{" "}
              <em className="not-italic text-[#C8441A] italic">dinner</em>.
            </h2>
          </FadeIn>
          <FadeIn delay={0.14}>
            <p className="text-[#6B5B4E] text-[15px] mt-3 leading-relaxed">
              Tap a category below to explore our offerings.
            </p>
          </FadeIn>
        </div>

        {/* Category cards grid */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-12">
            {menuCategories.map((cat) => {
              const isActive = activeId === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-4 border-2 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-[#C8441A] bg-white shadow-md text-[#C8441A]"
                      : "border-transparent bg-white/70 hover:bg-white hover:border-[#1C1410]/15 text-[#6B5B4E]"
                  }`}
                >
                  <span
                    className={isActive ? "text-[#C8441A]" : "text-[#6B5B4E]"}
                  >
                    {cat.icon}
                  </span>
                  <span
                    className={`text-[11px] sm:text-[12px] font-semibold text-center leading-tight ${
                      isActive ? "text-[#C8441A]" : "text-[#1C1410]"
                    }`}
                  >
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </FadeIn>

        {/* Dishes panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Panel header */}
            <div className="flex items-center justify-between mb-6">
              <h3
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-[28px] md:text-[32px] font-bold text-[#1C1410]"
              >
                {activeCategory.label} Menu
              </h3>
              <span className="text-[12px] text-[#9C8878] font-medium">
                {activeCategory.items.length} Items Available
              </span>
            </div>

            {/* Dish cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeCategory.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-white rounded-2xl p-5 border border-[#1C1410]/8 hover:border-[#C8441A]/25 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p
                      style={{ fontFamily: "var(--font-playfair)" }}
                      className="text-[19px] font-semibold text-[#1C1410] group-hover:text-[#C8441A] transition-colors leading-snug"
                    >
                      {item.name}
                    </p>
                    <span className="w-2 h-2 rounded-full bg-[#C8441A] flex-shrink-0" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <FadeIn delay={0.1}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-[#1C1410]/8 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✨</span>
              <p className="text-[14px] text-[#6B5B4E] leading-relaxed">
                <span className="font-semibold text-[#1C1410]">
                  Don&apos;t see what you&apos;re looking for?
                </span>{" "}
                We also take{" "}
                <span className="font-semibold text-[#C8441A]">
                  customised orders
                </span>{" "}
                — tell us your preference and we&apos;ll cook it just for you.
              </p>
            </div>
            <a
              href="tel:+919784399288"
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8441A] hover:bg-[#A8381A] text-white text-[13px] font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#C8441A]/25"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.45 5.45l1.65-1.85a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call to Customise
            </a>
          </div>
          <p className="text-center text-[12px] text-[#9C8878] mt-5 leading-relaxed">
            All items are{" "}
            <span className="font-semibold text-[#1C1410]">
              100% pure vegetarian
            </span>{" "}
            · Prepared fresh daily · No onion, no garlic available on request
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
