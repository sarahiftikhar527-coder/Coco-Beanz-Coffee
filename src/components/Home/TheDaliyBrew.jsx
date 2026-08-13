import React from "react";
// Apni images yahan import karein
import brew1 from "../../assets/images/brew1.jpg";
import brew2 from "../../assets/images/brew2.jpg";
import brew3 from "../../assets/images/brew3.jpg";

const TheDailyBrew = () => {
  const brewItems = [
    { id: 1, image: brew1, alt: "Barista making coffee" },
    { id: 2, image: brew2, alt: "Morning coffee and pastry" },
    { id: 3, image: brew3, alt: "Coffee setup and breakfast" },
  ];

  return (
    <section className="py-16 px-4 md:px-12 bg-white relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="mb-10 text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            The Daily Brew
          </h2>
        </div>

        {/* Carousel / Cards Container with overlapping side arrows */}
        <div className="relative flex items-center">
          
          {/* Left Navigation Arrow */}
          <button className="absolute -left-5 md:-left-6 z-20 bg-white shadow-md border border-gray-100 rounded-full w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-amber-50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards Grid (3 cards viewable) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {brewItems.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-gray-50 border border-gray-100 aspect-square relative group"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* Right Navigation Arrow */}
          <button className="absolute -right-5 md:-right-6 z-20 bg-white shadow-md border border-gray-100 rounded-full w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-amber-50 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
};

export default TheDailyBrew;