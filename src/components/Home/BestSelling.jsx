import { useRef } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiShoppingBag,
  FiHeart,
  FiStar,
} from "react-icons/fi";

import toastedbagle from "../../assets/images/toastedbagle.jpg";
import croissants from "../../assets/images/croissants.jpg";
import saltedbeefbagle from "../../assets/images/saltedbeefbagle.jpg";
import lemon from "../../assets/images/lemon.jpg";

const products = [
  {
    id: 1,
    name: "Toasted Bagels",
    image: toastedbagle,
    price: "$8.50",
    oldPrice: "$10.00",
    rating: "4.9",
    reviews: "128",
  },
  {
    id: 2,
    name: "Croissants",
    image: croissants,
    price: "$11.00",
    oldPrice: "$13.00",
    rating: "4.8",
    reviews: "96",
  },
  {
    id: 3,
    name: "Salted Beef Bagle",
    image: saltedbeefbagle,
    price: "$9.50",
    oldPrice: "$11.50",
    rating: "4.9",
    reviews: "114",
  },
  {
    id: 4,
    name: "Lemon",
    image: lemon,
    price: "$7.50",
    oldPrice: "$9.00",
    rating: "4.8",
    reviews: "87",
  },
];

export default function BestSelling() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -330 : 330,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="best-selling"
      className="relative w-full overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-18"
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-9 flex items-end justify-between"
        >
          <div>
            <h2 className="text-[28px] font-semibold tracking-tight text-[#15110F] sm:text-[32px]">
              Best Selling
            </h2>

            <div className="mt-1.5 h-[3px] w-16 rounded-full bg-[#D6A354]" />
          </div>

          <motion.button
            type="button"
            whileHover={{ x: 3 }}
            className="text-[13px] font-semibold text-[#D6A354] transition-colors duration-300 hover:text-[#9A6D2C] sm:text-sm"
          >
            View All
          </motion.button>
        </motion.div>

        <div className="relative">
          <motion.button
            type="button"
            onClick={() => scroll("left")}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Previous products"
            className="absolute left-[-17px] top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D6A354] shadow-[0_6px_20px_rgba(0,0,0,0.13)]"
          >
            <FiArrowLeft size={18} />
          </motion.button>

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto px-2 py-3 scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {products.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -7,
                }}
                className="group relative min-w-[230px] flex-shrink-0 overflow-hidden rounded-[22px] bg-white shadow-[0_5px_22px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_15px_38px_rgba(0,0,0,0.13)] sm:min-w-[245px]"
              >
                <div className="relative flex h-[215px] w-full items-center justify-center overflow-hidden bg-[#FAFAFA] p-3 sm:h-[225px] sm:p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                  />

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Add ${product.name} to wishlist`}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#4A3930] shadow-[0_5px_16px_rgba(0,0,0,0.12)] transition-colors duration-300 hover:bg-[#D6A354] hover:text-[#1E120B]"
                  >
                    <FiHeart size={15} />
                  </motion.button>

                  {index < 2 && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#D6A354] px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#1E120B]">
                      Best Seller
                    </span>
                  )}
                </div>

                <div className="px-5 pb-5 pt-4">
                  <h3 className="truncate text-[16px] font-bold text-[#251A14] sm:text-[17px]">
                    {product.name}
                  </h3>

                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex items-center gap-1 text-[#D6A354]">
                      <FiStar size={12} fill="currentColor" />

                      <span className="text-[11px] font-bold text-[#3D3029]">
                        {product.rating}
                      </span>
                    </div>

                    <span className="text-[10px] font-medium text-[#8C817B]">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[16px] font-bold text-[#1E120B] sm:text-[17px]">
                        {product.price}
                      </span>

                      <span className="text-[10px] font-medium text-[#9D9691] line-through">
                        {product.oldPrice}
                      </span>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{
                        scale: 1.08,
                      }}
                      whileTap={{
                        scale: 0.92,
                      }}
                      aria-label={`Add ${product.name} to cart`}
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#1E120B] text-[#D6A354] shadow-[0_5px_15px_rgba(30,18,11,0.18)] transition-colors duration-300 hover:bg-[#D6A354] hover:text-[#1E120B]"
                    >
                      <FiShoppingBag size={15} />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={() => scroll("right")}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Next products"
            className="absolute right-[-17px] top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D6A354] shadow-[0_6px_20px_rgba(0,0,0,0.13)]"
          >
            <FiArrowRight size={18} />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-10 h-px w-full bg-[#EDE7E1]"
        />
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