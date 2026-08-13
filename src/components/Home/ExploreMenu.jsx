import { useRef } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiShoppingBag,
  FiArrowUpRight,
} from "react-icons/fi";

import breakfastbagles from "../../assets/images/breakfastbagles.jpg";
import premium from "../../assets/images/premium.jpg";
import alldaybagles from "../../assets/images/alldaybagles.jpg";
import burrito from "../../assets/images/burrito.png";
import bakeryselection from "../../assets/images/bakeryselection.png";
import store from "../../assets/images/store.png";
import drinks from "../../assets/images/drinks.png";

const categories = [
  {
    id: 1,
    name: "BREAKFAST BAGELS",
    image: breakfastbagles,
  },
  {
    id: 2,
    name: "PREMIUM BAGELS",
    image: premium,
  },
  {
    id: 3,
    name: "ALL DAY BAGELS",
    image: alldaybagles,
  },
  {
    id: 4,
    name: "GOURMET CROISSANTS",
    image: burrito,
  },
];

const bakeryTags = [
  "Bagels",
  "Croissants",
  "Drinks",
  "Coffee",
  "Cakes",
  "Savories",
];

export default function ExploreMenu() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="categories"
      className="relative w-full bg-white px-5 py-14 sm:px-8 sm:py-18"
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <div className="mb-9 flex items-end justify-between">
          <div>
            <h2 className="text-[28px] font-semibold tracking-tight text-[#15110F] sm:text-[32px]">
              Explore Menu
            </h2>

            <div className="mt-1.5 h-[3px] w-16 bg-[#D6A354]" />
          </div>

          <button
            type="button"
            className="text-[13px] font-semibold text-[#D6A354] transition hover:text-[#9A6D2C] sm:text-sm"
          >
            View All
          </button>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous category"
            className="absolute left-[-17px] top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D6A354] shadow-[0_6px_20px_rgba(0,0,0,0.13)] transition hover:scale-105"
          >
            <FiArrowLeft size={18} />
          </button>

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto px-2 py-2 scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {categories.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -5 }}
                className="group flex h-[235px] min-w-[235px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-[23px] bg-white px-4 py-5 shadow-[0_4px_20px_rgba(0,0,0,0.09)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.13)] sm:h-[245px] sm:min-w-[245px]"
              >
                <div className="flex h-[178px] w-full items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full scale-[1.1] object-contain transition duration-500 group-hover:scale-[1.17]"
                  />
                </div>

                <p className="mb-1 whitespace-nowrap text-center text-[11px] font-bold tracking-[0.025em] text-[#35251C] sm:text-[12px]">
                  {item.name}
                </p>
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next category"
            className="absolute right-[-17px] top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D6A354] shadow-[0_6px_20px_rgba(0,0,0,0.13)] transition hover:scale-105"
          >
            <FiArrowRight size={18} />
          </button>
        </div>

        <div className="mt-12 overflow-hidden rounded-[20px] bg-[#E8D9C6]">
          <div className="relative flex h-[285px] w-full items-center sm:h-[300px]">
            <div className="relative z-10 w-[55%] px-8 sm:px-11">
              <h3 className="text-[24px] font-bold tracking-tight text-[#38251A] sm:text-[27px]">
                Bakery Selection
              </h3>

              <p className="mt-4 max-w-[430px] text-[11px] font-medium leading-[1.75] text-[#594438] sm:text-[12px]">
                Freshly baked favorites made with quality ingredients.
                Discover our delicious selection of bagels, cakes, cookies
                and savory treats.
              </p>

              <div className="mt-6 grid w-fit grid-cols-3 gap-2.5">
                {bakeryTags.map((tag, index) => (
                  <button
                    key={tag}
                    type="button"
                    className={`rounded-full border px-4 py-1.5 text-[9px] font-bold transition sm:px-4.5 sm:text-[10px] ${
                      index === 0 || index === 3 || index === 5
                        ? "border-[#5A4434] bg-[#5A4434] text-white"
                        : "border-[#765E4C] bg-transparent text-[#4B382B] hover:bg-[#765E4C] hover:text-white"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="absolute right-0 top-0 h-full w-[50%]">
              <img
                src={bakeryselection}
                alt="Bakery Selection"
                className="h-full w-full object-contain object-right"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            whileHover={{ y: -4 }}
            className="group relative h-[285px] overflow-hidden rounded-[19px] sm:h-[300px]"
          >
            <img
              src={store}
              alt="Coco Beanz Store"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="relative h-[285px] overflow-hidden rounded-[19px] bg-[#351B0D] sm:h-[300px]"
          >
            <img
              src={drinks}
              alt="Drinks"
              className="absolute inset-0 h-full w-full object-contain object-center"
            />

            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7">
              <h3 className="text-[22px] font-bold text-white sm:text-[24px]">
                Drinks
              </h3>

              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-white sm:text-[13px]">
                  Try Now!
                </span>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold text-[#2A1A10] transition hover:bg-[#D6A354]"
                >
                  Add to cart
                  <FiArrowUpRight size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open shopping cart"
        className="absolute right-4 top-[28px] z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#1E120B] text-[#D6A354] shadow-[0_8px_25px_rgba(0,0,0,0.20)] sm:right-7"
      >
        <FiShoppingBag size={19} />
      </motion.button>
    </section>
  );
}