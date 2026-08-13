import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import aboutBanner from "../assets/images/about-banner.jpg";
import aboutImg1 from "../assets/images/about-img-1.jpg";
import aboutImg2 from "../assets/images/about-img-2.jpg";

const AboutUs = () => {
  const navigate = useNavigate();

  const handleDiscoverMore = () => {
    document.getElementById("about-details")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleExploreMenu = () => {
    navigate("/menu");
  };

  return (
    <section className="w-full overflow-hidden bg-[#FCFBF9] text-gray-800">
      <div className="relative flex h-[350px] w-full flex-col items-center justify-center overflow-hidden px-4 text-center md:h-[450px]">
        <div className="absolute inset-0 z-0">
          <img
            src={aboutBanner}
            alt="About Us"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl text-white"
        >
          <h1 className="mb-3 text-3xl font-bold tracking-wide md:text-5xl">
            About Us
          </h1>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-gray-200 md:text-sm">
            Discover the story behind Coco Beanz, where every cup is crafted
            with passion, warmth, and a love for exceptional coffee.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-6 z-10 hidden flex-col items-center md:flex"
        >
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/70 p-1">
            <div className="h-2 w-1 animate-bounce rounded-full bg-white" />
          </div>
        </motion.div>
      </div>

      <div
        id="about-details"
        className="mx-auto flex max-w-6xl flex-col gap-40 px-6 py-20 md:gap-52 md:py-28"
      >
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-20 lg:flex-row lg:gap-36"
        >
          <div className="flex w-full justify-center lg:w-1/2 lg:justify-start">
            <motion.div
              whileHover={{ rotate: -3, scale: 1.025 }}
              transition={{ duration: 0.35 }}
              className="relative ml-0 h-[300px] w-[245px] -rotate-3 md:h-[340px] md:w-[285px] lg:ml-12"
            >
              <div className="pointer-events-none absolute inset-0 translate-x-4 -translate-y-4 border border-[#A66A2C]/50" />

              <img
                src={aboutImg1}
                alt="Coffee pouring"
                className="relative z-10 h-full w-full object-cover shadow-lg"
              />
            </motion.div>
          </div>

          <div className="w-full pl-0 text-left lg:w-1/2 lg:pl-12">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[4px] text-[#A66A2C]">
              Our Story
            </span>

            <h2 className="mb-6 font-lobster text-3xl font-normal leading-tight text-gray-900 md:text-5xl">
              Coffee Heaven
            </h2>

            <div className="mb-6 h-px w-16 bg-[#A66A2C]" />

            <p className="mb-6 max-w-lg text-xs leading-7 text-gray-600 md:text-sm">
              At Coco Beanz, coffee is more than just a drink. It is a moment
              of comfort, connection, and happiness. We carefully select
              quality beans and create every cup with passion and attention to
              detail.
            </p>

            <p className="mb-8 max-w-lg text-xs leading-7 text-gray-600 md:text-sm">
              From your first morning coffee to relaxing evenings with friends,
              we are here to make every moment a little warmer and more
              memorable.
            </p>

            <motion.button
              type="button"
              onClick={handleDiscoverMore}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-[#1B120C] px-7 py-3.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#A66A2C] md:text-sm"
            >
              Discover More
              <span className="text-base">→</span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col-reverse items-center gap-20 lg:flex-row lg:gap-36"
        >
          <div className="w-full text-left lg:w-1/2 lg:pr-12">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[4px] text-[#A66A2C]">
              Made With Love
            </span>

            <h2 className="mb-6 max-w-xl font-lobster text-3xl font-normal leading-tight text-gray-900 md:text-5xl">
              Nothing a good coffee can't fix!
            </h2>

            <div className="mb-6 h-px w-20 bg-[#A66A2C]" />

            <p className="mb-6 max-w-lg text-xs leading-7 text-gray-600 md:text-sm">
              Life can be busy, but there is always time for a great cup of
              coffee. Our cozy space and carefully crafted drinks are designed
              to give you a moment to slow down and enjoy.
            </p>

            <p className="mb-8 max-w-lg text-xs leading-7 text-gray-600 md:text-sm">
              Whether you are catching up with friends, working on something
              important, or simply enjoying some quiet time, Coco Beanz is your
              perfect coffee destination.
            </p>

            <motion.button
              type="button"
              onClick={handleExploreMenu}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-[#1B120C] px-7 py-3.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#A66A2C] md:text-sm"
            >
              Explore Our Menu
              <span className="text-base">→</span>
            </motion.button>
          </div>

          <div className="flex w-full justify-center lg:w-1/2 lg:justify-end">
            <motion.div
              whileHover={{ rotate: 3, scale: 1.025 }}
              transition={{ duration: 0.35 }}
              className="relative mr-0 h-[300px] w-[245px] rotate-3 md:h-[340px] md:w-[285px] lg:mr-12"
            >
              <div className="pointer-events-none absolute inset-0 -translate-x-4 -translate-y-4 border border-[#A66A2C]/50" />

              <img
                src={aboutImg2}
                alt="Coffee cups"
                className="relative z-10 h-full w-full object-cover shadow-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;