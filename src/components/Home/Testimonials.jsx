import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Malaya Serafica",
      initial: "M",
      time: "3 MONTHS AGO",
      rating: 5,
      review: "Coco Beanz truly stands out, offering a fantastic coffee shop experience that hits all the right notes. Firstly, the location is perfect. Easily accessible and with a welcoming vibe, it's the ideal spot whether you're popping in for a quick takeaway or settling down for a relaxed catch-up. The service is consistently excellent. From the moment you walk in, you're greeted with...",
    },
    {
      id: 2,
      name: "T",
      initial: "T",
      time: "3 MONTHS AGO",
      rating: 5,
      review: "Have had two takeaways coffees here now. Great location right next to Colliers Wood Tube station. Both times the coffee was very good, well priced, and the staff were very friendly. The cafe itself seems very nice on the inside with lots of seats and a toilet. Nice and warm in this cold weather.",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-12 bg-[#FDFBF7] relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Header & View All Reviews Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-amber-800 uppercase mb-2">
              <span className="w-8 h-[1px] bg-amber-800"></span>
              Testimonials
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Loved on Google
            </h2>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
              <span className="font-medium text-gray-800">Cocobeanz Colliers Wood</span>
              <span>•</span>
              <div className="flex text-amber-400">
                {"★".repeat(5)}
              </div>
              <span className="font-bold text-gray-800">4.5</span>
            </div>
          </div>

          <a
            href="#all-reviews"
            className="inline-flex items-center justify-center bg-[#2D1810] hover:bg-amber-600 text-white text-xs md:text-sm font-medium px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            View All Reviews →
          </a>
        </div>

        {/* Testimonial Cards Carousel Container */}
        <div className="relative flex items-center">
          {/* Left Arrow */}
          <button className="absolute -left-4 md:-left-6 z-10 bg-white shadow-md border border-gray-100 rounded-full p-2.5 text-gray-700 hover:bg-amber-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-sm">
                        {item.initial}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm md:text-base">{item.name}</h4>
                        <div className="flex text-amber-400 text-xs">
                          {"★".repeat(item.rating)}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold text-gray-400 tracking-wider">
                      {item.time}
                    </span>
                  </div>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed italic mb-4">
                    "{item.review}"
                  </p>
                </div>

                <div>
                  <a href="#read-more" className="text-xs font-bold text-amber-800 underline hover:text-amber-900">
                    Read full review
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button className="absolute -right-4 md:-right-6 z-10 bg-white shadow-md border border-gray-100 rounded-full p-2.5 text-gray-700 hover:bg-amber-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <span className="w-6 h-1.5 bg-[#2D1810] rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;