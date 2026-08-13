import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import hero from "../../assets/images/hero.jpg";

export default function Hero() {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/menu");
  };

  return (
    <section
      id="home"
      className="relative min-h-[620px] w-full overflow-hidden bg-[#1b120c] sm:min-h-[680px] lg:min-h-[720px]"
    >
      <motion.img
        src={hero}
        alt="Freshly brewed coffee"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      <div className="relative z-10 mx-auto flex min-h-[620px] w-full max-w-[1440px] items-center px-6 pt-28 pb-16 sm:min-h-[680px] sm:px-10 sm:pt-32 lg:min-h-[720px] lg:px-14 lg:pt-32">
        <div className="max-w-[700px]">
          <motion.h1
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[650px] text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[58px] xl:text-[62px]"
          >
            Freshly Brewed Coffee and Baked with Love, Just for You
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              x: -25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-[600px] text-sm leading-6 text-white/85 sm:text-base sm:leading-7"
          >
            Lorem ipsum dolor sit amet consectetur. Nibh nunc aliquam est
            porta egestas quis nibh tellus. Lorem ipsum dolor sit amet
            consectetur. Nibh nunc aliquam est porta egestas quis nibh tellus.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8"
          >
            <motion.button
              type="button"
              onClick={handleShopNow}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group inline-flex items-center gap-3 border border-white/80 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#D6A354] hover:bg-[#D6A354] hover:text-[#1B120C]"
            >
              <span>Shop Now</span>

              <FiArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 0.8,
        }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/25 to-transparent"
      />
    </section>
  );
}