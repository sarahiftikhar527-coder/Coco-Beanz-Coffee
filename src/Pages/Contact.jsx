import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import contactBanner from "../assets/images/hero.jpg";
import mapImage from "../assets/images/map-image.jpg";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="w-full overflow-hidden bg-[#FCFBF9] text-gray-800">
      <div className="relative flex h-[350px] w-full flex-col items-center justify-center overflow-hidden px-4 text-center md:h-[450px]">
        <div className="absolute inset-0 z-0">
          <img
            src={contactBanner}
            alt="Contact Us"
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
            Contact Us
          </h1>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-gray-200 md:text-sm">
            Have a question or want to know more about Coco Beanz? Send us a
            message and our team will be happy to help you.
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
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">

      
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl bg-white p-6 shadow-md sm:p-8 lg:col-span-7"
          >
            <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
              Send Message
            </h2>

            <p className="mt-1 mb-7 text-xs text-gray-500">
              Fill out the form and we'll get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

       
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-gray-700"
                    >
                      Name
                    </label>

                    <span className="rounded-full bg-[#FBFFE4] px-2 py-0.5 text-[10px] font-medium text-[#A66A2C]">
                      Required
                    </span>
                  </div>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 outline-none transition-all duration-300 focus:border-[#C97E06] focus:ring-2 focus:ring-[#C97E06]/10"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-gray-700"
                    >
                      Email Address
                    </label>

                    <span className="rounded-full bg-[#FBFFE4] px-2 py-0.5 text-[10px] font-medium text-[#A66A2C]">
                      Required
                    </span>
                  </div>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 outline-none transition-all duration-300 focus:border-[#C97E06] focus:ring-2 focus:ring-[#C97E06]/10"
                  />
                </div>
              </div>

             
              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium text-gray-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 outline-none transition-all duration-300 focus:border-[#C97E06] focus:ring-2 focus:ring-[#C97E06]/10"
                />
              </div>

         
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-gray-700"
                  >
                    Message
                  </label>

                  <span className="rounded-full bg-[#FBFFE4] px-2 py-0.5 text-[10px] font-medium text-[#A66A2C]">
                    Required
                  </span>
                </div>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 outline-none transition-all duration-300 focus:border-[#C97E06] focus:ring-2 focus:ring-[#C97E06]/10"
                />
              </div>

              {/* BUTTON AREA */}
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

                <div className="flex items-center gap-2 text-xs text-emerald-600">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-[10px]">
                    ✓
                  </span>

                  Your info is kept private
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full border-0 rounded-lg bg-gradient-to-r from-[#C97E06] to-[#633E03] px-8 py-3 text-xs font-semibold text-white shadow-md outline-none transition-all duration-300 hover:from-[#633E03] hover:to-[#C97E06] hover:shadow-lg focus:outline-none sm:w-auto md:text-sm"
                >
                  Send Message
                </motion.button>
              </div>

        
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="rounded-lg bg-green-50 px-4 py-3 text-xs font-medium text-green-700"
                  >
                    ✓ Your message has been sent successfully. We'll get back
                    to you soon!
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

       
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >

      
            <div className="rounded-xl border border-yellow-100 bg-[#FBFFE4] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-800">
                📍 Address
              </span>

              <p className="mt-2 text-xs leading-6 text-gray-600">
                P# 23 Near UBL Bank Plaza, Susan Road, Madinah Town,
                Faisalabad.
              </p>
            </div>

            {/* BUSINESS HOURS */}
            <div className="rounded-xl border border-yellow-100 bg-[#FBFFE4] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-800">
                🕒 Business Hours
              </span>

              <p className="mt-2 text-xs text-gray-600">
                Mon - Sat : 10am - 7pm
              </p>

              <p className="mt-1 text-xs text-gray-600">
                Sunday : Closed
              </p>
            </div>

            {/* MAP */}
            <motion.a
              href="https://www.google.com/maps/search/?api=1&query=P%23%2023%20Near%20UBL%20Bank%20Plaza%2C%20Susan%20Road%2C%20Madinah%20Town%2C%20Faisalabad"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.01 }}
              className="group block overflow-hidden rounded-xl border border-yellow-100 shadow-sm"
            >
              <div className="relative">
                <img
                  src={mapImage}
                  alt="Location Map"
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
                  <span className="translate-y-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#301B0C] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Open in Google Maps
                  </span>
                </div>
              </div>
            </motion.a>

            {/* PHONE */}
            <a
              href="tel:+923027833985"
              className="flex items-center justify-between rounded-xl border border-yellow-100 bg-[#FBFFE4] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-medium text-gray-800">
                📞 Call us
              </span>

              {/* ONLY NUMBER HAS #301B0C */}
              <span className="rounded-md bg-[#301B0C] px-3 py-1.5 text-xs font-medium text-white">
                +923027833985
              </span>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:info@cocobean.com"
              className="flex items-center justify-between rounded-xl border border-yellow-100 bg-[#FBFFE4] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-medium text-gray-800">
                ✉ Email Address
              </span>

        
              <span className="rounded-md bg-[#301B0C] px-3 py-1.5 text-xs font-medium text-white">
                info@cocobean.com
              </span>
            </a>

         
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-yellow-100 bg-[#FBFFE4] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-medium text-gray-800">
                🔗 LinkedIn
              </span>

            
              <span className="rounded-md bg-[#301B0C] px-3 py-1.5 text-xs font-medium text-white">
                info@cocobean.com
              </span>
            </a>

        
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-yellow-100 bg-[#FBFFE4] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-medium text-gray-800">
                📸 Instagram
              </span>

            
              <span className="rounded-md bg-[#301B0C] px-3 py-1.5 text-xs font-medium text-white">
              info@cocobean.com
              </span>
            </a>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;