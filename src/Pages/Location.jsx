import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiChevronRight,
  FiNavigation,
} from "react-icons/fi";
import locationBanner from "../assets/images/hero.jpg";

const LocationFinder = () => {
  const stores = [
    {
      id: 1,
      name: "Thornton Heath",
      address: "Thornton Heath, London, UK",
      query: "Thornton Heath London UK",
      lat: 51.3988,
      lng: -0.1003,
    },
    {
      id: 2,
      name: "Colliers Wood",
      address: "Colliers Wood, London, UK",
      query: "Colliers Wood London UK",
      lat: 51.418,
      lng: -0.1698,
    },
    {
      id: 3,
      name: "Tolworth",
      address: "Tolworth, Surbiton, London, UK",
      query: "Tolworth London UK",
      lat: 51.3776,
      lng: -0.2808,
    },
    {
      id: 4,
      name: "Wimbledon",
      address: "Wimbledon, London, UK",
      query: "Wimbledon London UK",
      lat: 51.4214,
      lng: -0.2066,
    },
    {
      id: 5,
      name: "Croydon",
      address: "Croydon, London, UK",
      query: "Croydon London UK",
      lat: 51.3762,
      lng: -0.0982,
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState(stores[0]);
  const [mapQuery, setMapQuery] = useState(stores[0].query);
  const [isFinding, setIsFinding] = useState(false);
  const [message, setMessage] = useState("");

  const filteredStores = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return stores;

    return stores.filter(
      (store) =>
        store.name.toLowerCase().includes(value) ||
        store.address.toLowerCase().includes(value)
    );
  }, [search]);

  const selectStore = (store) => {
    setSelectedStore(store);
    setMapQuery(store.query);
    setMessage("");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!filteredStores.length) {
      setMessage("No location found.");
      return;
    }

    selectStore(filteredStores[0]);
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const earthRadius = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadius * c;
  };

  const findNearestStore = () => {
    if (!navigator.geolocation) {
      setMessage("Location services are not supported by your browser.");
      return;
    }

    setIsFinding(true);
    setMessage("Finding your nearest store...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        let nearestStore = stores[0];
        let shortestDistance = Infinity;

        stores.forEach((store) => {
          const distance = calculateDistance(
            userLat,
            userLng,
            store.lat,
            store.lng
          );

          if (distance < shortestDistance) {
            shortestDistance = distance;
            nearestStore = store;
          }
        });

        setSelectedStore(nearestStore);
        setMapQuery(nearestStore.query);

        setMessage(
          `${nearestStore.name} is your nearest store • ${shortestDistance.toFixed(
            1
          )} km away`
        );

        setIsFinding(false);
      },
      () => {
        setIsFinding(false);
        setMessage(
          "Unable to access your location. Please allow location permission."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  const googleMapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedStore.query
  )}`;

  return (
    <section className="w-full overflow-hidden bg-[#FCFBF9] text-gray-800">
      <div className="relative flex h-[350px] w-full flex-col items-center justify-center overflow-hidden px-4 text-center md:h-[450px]">
        <div className="absolute inset-0 z-0">
          <img
            src={locationBanner}
            alt="Location Header"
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
            Location
          </h1>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-gray-200 md:text-sm">
            Find your nearest Coco Beanz location and enjoy your favorite
            coffee, freshly prepared just for you.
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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-4"
          >
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Stores{" "}
                <span className="text-gray-500">
                  ({filteredStores.length})
                </span>
              </h2>
            </div>

            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Search here"
                  className="w-full rounded-md border border-gray-300 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-black focus:ring-1 focus:ring-black"
                />
              </div>

              <button
                type="submit"
                className="mt-3 w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#222]"
              >
                Search
              </button>
            </form>

            <button
              type="button"
              onClick={findNearestStore}
              disabled={isFinding}
              className="mb-5 flex w-full items-center justify-center gap-2 rounded-md border border-black bg-white px-4 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiNavigation
                size={16}
                className={isFinding ? "animate-pulse" : ""}
              />

              {isFinding ? "Finding nearest..." : "Find Nearest Store"}
            </button>

            {message && (
              <div className="mb-5 rounded-md bg-gray-100 px-4 py-3 text-xs leading-5 text-gray-700">
                {message}
              </div>
            )}

            <div className="max-h-[350px] overflow-y-auto pr-1">
              {filteredStores.length > 0 ? (
                <ul className="divide-y divide-gray-100 border-t border-gray-100">
                  {filteredStores.map((store) => {
                    const isSelected = selectedStore.id === store.id;

                    return (
                      <motion.li
                        key={store.id}
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <button
                          type="button"
                          onClick={() => selectStore(store)}
                          className={`flex w-full items-center justify-between py-4 text-left transition-all duration-300 ${
                            isSelected
                              ? "rounded-md bg-black px-3 text-white"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <div>
                            <span
                              className={`text-sm font-medium ${
                                isSelected
                                  ? "text-white"
                                  : "text-gray-700"
                              }`}
                            >
                              {store.name}
                            </span>

                            <p
                              className={`mt-1 text-[11px] ${
                                isSelected
                                  ? "text-white/70"
                                  : "text-gray-400"
                              }`}
                            >
                              {store.address}
                            </p>
                          </div>

                          <FiChevronRight
                            className={`shrink-0 ${
                              isSelected
                                ? "text-white"
                                : "text-gray-400"
                            }`}
                            size={16}
                          />
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              ) : (
                <div className="py-10 text-center">
                  <h3 className="text-sm font-semibold text-gray-800">
                    No locations found
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Try searching for another location.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[500px] overflow-hidden rounded-2xl shadow-lg lg:col-span-8"
          >
            <iframe
              key={mapQuery}
              title={`Map showing ${selectedStore.name}`}
              src={googleMapsUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            <motion.a
              href={googleMapsOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-md transition-colors duration-300 hover:bg-gray-100 md:right-6 md:top-6"
            >
              <span className="text-black">
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <span className="text-xs font-semibold tracking-wide text-gray-900">
                OPEN IN GOOGLE MAPS
              </span>
            </motion.a>

            <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm md:bottom-6 md:left-6">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
                Selected Store
              </p>

              <p className="mt-1 text-sm font-bold text-gray-900">
                {selectedStore.name}
              </p>

              <p className="mt-1 text-[11px] text-gray-500">
                {selectedStore.address}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationFinder;