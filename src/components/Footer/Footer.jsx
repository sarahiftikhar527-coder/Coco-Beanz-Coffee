import React from "react";
import footerBg from "../../assets/images/footer-bg.jpg";
import splashCup1 from "../../assets/images/splash-cup-1.png";
import splashCup2 from "../../assets/images/splash-cup-2.png";

const FooterSubscribe = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-[#472A08] py-20 px-4 md:px-12 text-white">
      <div className="absolute inset-0 z-0">
        <img
          src={footerBg}
          alt="Coffee background"
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-[#472A08]/40" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="mb-2 text-2xl font-normal tracking-wide text-white md:text-4xl">
          Subscribe to get Latest News
        </h2>

        <p className="mb-6 max-w-md text-xs leading-relaxed text-gray-200 md:text-sm">
          Lorem ipsum dolor sit amet consectetur. Nibh nunc aliquam est porta
          egestas quis nibh tellus
        </p>

        <div className="flex w-full max-w-xl items-center rounded-none bg-white shadow-2xl">
          <input
            type="text"
            placeholder="Lorem ipsum dolor sit amet"
            className="w-full bg-transparent px-5 py-3.5 text-sm text-gray-500 placeholder-gray-400 focus:outline-none"
          />

          <button
            type="button"
            className="whitespace-nowrap bg-[#F4D03F] px-8 py-3.5 text-sm font-medium text-gray-900 transition-colors hover:bg-[#e2bd2e]"
          >
            Subscribe
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-[-15px] z-30 hidden w-56 origin-bottom-left rotate-[18deg] md:w-72 lg:block">
        <img
          src={splashCup1}
          alt="Coffee splash cup left"
          className="h-auto w-full object-contain drop-shadow-2xl"
        />
      </div>

      <div className="pointer-events-none absolute bottom-8 right-[-15px] z-30 hidden w-56 origin-bottom-right -rotate-[18deg] md:w-72 lg:block">
        <img
          src={splashCup2}
          alt="Coffee splash cup right"
          className="h-auto w-full object-contain drop-shadow-2xl"
        />
      </div>

      <div className="absolute bottom-0 left-0 z-20 h-12 w-full bg-[#241101]" />
    </footer>
  );
};

export default FooterSubscribe;