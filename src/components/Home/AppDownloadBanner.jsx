import React from "react";
import phoneHandImage from "../../assets/images/phone-hand.png";
import pastryImage from "../../assets/images/pastry-bagel.png";
import phonebg from "../../assets/images/phonebg.jpg";
import user1 from "../../assets/images/user1.jpg";
import user2 from "../../assets/images/user2.jpg";
import user3 from "../../assets/images/user3.jpg";

const AppDownloadBanner = () => {
  return (
    <section className="relative my-8 w-full overflow-hidden bg-[#190B00]">
      <div className="absolute inset-0 z-0 grid grid-cols-1 lg:grid-cols-2">
        <div className="h-full w-full bg-[#190B00]"></div>

        <div className="relative h-full w-full overflow-hidden">
          <img
            src={phonebg}
            alt="Phone background"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </div>

      <div className="relative z-10 grid min-h-[480px] grid-cols-1 items-center lg:grid-cols-2">
        <div className="relative flex h-full flex-col justify-between px-6 py-12 md:px-12 lg:px-16">
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl font-bold leading-tight tracking-wide text-white md:text-3xl lg:text-4xl">
              Discover, Explore, and Shop <br />
              Your Perfect Choice Anytime <br />
              with Our App.
            </h2>

            <p className="max-w-lg text-xs leading-relaxed text-gray-300 md:text-sm">
              Lorem ipsum dolor sit amet consectetur. Nibh nunc aliquam est
              porta egestas quis nibh tellus. Lorem ipsum dolor sit amet
              consectetur. Nibh nunc aliquam est porta egestas quis nibh tellus.
            </p>

            <div className="pt-2">
              <a
                href="#download"
                className="group inline-flex items-center gap-3 rounded-full border border-amber-400/50 px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-amber-400 hover:text-gray-900"
              >
                <span>Download the App</span>

                <span className="rounded-full bg-amber-400 p-1 text-gray-900 transition-colors group-hover:bg-gray-900 group-hover:text-white">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2.5">
                <img
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-[#190B00]"
                  src={user1}
                  alt="User 1"
                />

                <img
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-[#190B00]"
                  src={user2}
                  alt="User 2"
                />

                <img
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-[#190B00]"
                  src={user3}
                  alt="User 3"
                />
              </div>

              <div className="text-[11px] leading-tight text-gray-300 md:text-xs">
                <span className="font-bold text-white">Loved by 200K+</span>
                <br />
                Coffee lovers
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[25px] right-[-30px] z-20 hidden w-72 md:w-80 lg:block lg:w-96">
            <img
              src={pastryImage}
              alt="Fresh pastry"
              className="h-auto w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="relative flex h-full items-end justify-center px-4 lg:justify-end lg:px-8">
         <div className="relative w-full max-w-sm translate-y-4 lg:max-w-md lg:translate-y-4">
  <img
    src={phoneHandImage}
    alt="App on Phone held in hand"
    className="h-auto w-full scale-105 object-contain drop-shadow-2xl lg:scale-110"
  />
</div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadBanner;