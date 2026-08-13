import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiChevronRight,
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiHome,
  FiCoffee,
  FiBookOpen,
  FiInfo,
  FiMail,
} from "react-icons/fi";

import { motion, AnimatePresence } from "framer-motion";

import logo from "../../assets/images/logo.png";
import navimg from "../../assets/images/navimg.png";
import { useCart } from "../../context/CartContext";

const navLinks = [
  { name: "Home", path: "/", icon: FiHome },
  { name: "Menu", path: "/menu", icon: FiCoffee },
  { name: "Blog", path: "/blog", icon: FiBookOpen },
  { name: "About", path: "/about", icon: FiInfo },
  { name: "Contact", path: "/contact", icon: FiMail },
  { name: "Branch Locator", path: "/location", icon: FiMapPin },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { cartItems = [] } = useCart();

  const cartCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen || loginOpen || signupOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, loginOpen, signupOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSearchClick = () => {
    setMenuOpen(false);
    navigate("/search");
  };

  const handleCartClick = () => {
    setMenuOpen(false);
    navigate("/cart");
  };

  const openLogin = () => {
    setMenuOpen(false);
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const openSignup = () => {
    setMenuOpen(false);
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const closeLogin = () => {
    setLoginOpen(false);
  };

  const closeSignup = () => {
    setSignupOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[1000] w-full">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex h-[29px] items-center justify-between bg-[#17100C] px-4 text-white sm:px-8 lg:px-10"
        >
          <button
            type="button"
            onClick={() => navigate("/location")}
            className="flex items-center gap-1.5 text-[9px] font-medium transition hover:text-[#D6A354] sm:text-[10px]"
          >
            <FiMapPin size={11} className="text-[#D6A354]" />
            <span>Enter Delivery Address</span>
          </button>

          <div className="flex items-center gap-3 text-white/90">
            <a
              href="#"
              aria-label="Facebook"
              className="transition hover:text-[#D6A354]"
            >
              <FiFacebook size={12} />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="transition hover:text-[#D6A354]"
            >
              <FiInstagram size={12} />
            </a>

            <a
              href="#"
              aria-label="Twitter"
              className="transition hover:text-[#D6A354]"
            >
              <FiTwitter size={12} />
            </a>

            <a
              href="#"
              aria-label="Pinterest"
              className="flex h-[13px] w-[13px] items-center justify-center rounded-full border border-white/80 text-[7px] font-bold transition hover:border-[#D6A354] hover:text-[#D6A354]"
            >
              P
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`relative flex h-[66px] items-center border-b border-black/10 px-5 transition-all duration-500 sm:px-8 lg:px-10 ${
            scrolled
              ? "shadow-[0_10px_35px_rgba(0,0,0,0.2)]"
              : "shadow-[0_3px_15px_rgba(0,0,0,0.08)]"
          }`}
          style={{
            backgroundImage: `url(${navimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[#F0E2CE]/[0.78]" />

          <div className="relative z-10 flex w-full items-center justify-between">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#21140D] transition-all duration-300 hover:bg-black/5"
            >
              <FiMenu size={24} strokeWidth={2.3} />
            </motion.button>

            <Link
              to="/"
              aria-label="Coco Beanz Home"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.img
                src={logo}
                alt="Coco Beanz"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.25 }}
                className="w-[125px] object-contain sm:w-[145px] lg:w-[170px]"
              />
            </Link>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={openLogin}
                className="rounded-full bg-[#E6B85F] px-5 py-2 text-[11px] font-semibold text-[#1B120C] shadow-sm transition-all duration-300 hover:bg-[#D6A354] hover:shadow-md sm:px-6 sm:text-xs"
              >
                Login
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={openSignup}
                className="rounded-full bg-[#251912] px-5 py-2 text-[11px] font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#D6A354] hover:text-[#1B120C] sm:px-6 sm:text-xs"
              >
                Sign Up
              </motion.button>
            </div>
          </div>
        </motion.div>
      </header>

      <div className="h-[95px]" />

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[1100] bg-black/50 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed left-0 top-0 z-[1200] flex h-screen w-[85%] max-w-[320px] flex-col overflow-y-auto bg-white shadow-[20px_0_50px_rgba(0,0,0,0.15)]"
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <h2 className="text-base font-extrabold tracking-wider text-gray-900">
                  MENU
                </h2>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="border-b border-gray-100 px-6 py-5">
                <p className="mb-3 text-xs font-semibold text-gray-800">
                  Welcome
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={openLogin}
                    className="rounded-xl border border-gray-200 bg-white py-2.5 text-center text-xs font-bold tracking-wide text-gray-900 shadow-sm transition hover:bg-gray-50"
                  >
                    LOGIN
                  </button>

                  <button
                    type="button"
                    onClick={openSignup}
                    className="rounded-xl bg-[#F59E0B] py-2.5 text-center text-xs font-bold tracking-wide text-white shadow-sm transition hover:bg-[#D97706]"
                  >
                    SIGN UP
                  </button>
                </div>
              </div>

              <div className="px-6 py-5">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  OTHERS
                </p>

                <div className="space-y-1">
                  {navLinks.map((item) => {
                    const IconComponent = item.icon;

                    return (
                      <NavLink
                        key={item.name}
                        to={item.path}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                          `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                            isActive
                              ? "font-semibold text-gray-900"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          }`
                        }
                      >
                        <span className="flex items-center gap-3">
                          {IconComponent && (
                            <IconComponent
                              size={18}
                              className="text-gray-500 group-hover:text-gray-900"
                            />
                          )}

                          <span>{item.name}</span>
                        </span>

                        <FiChevronRight
                          size={16}
                          className="text-gray-400 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </NavLink>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto space-y-2 border-t border-gray-100 px-6 py-4">
                <button
                  type="button"
                  onClick={handleSearchClick}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                >
                  <span className="flex items-center gap-3">
                    <FiSearch size={18} className="text-gray-500" />
                    <span>Search</span>
                  </span>

                  <FiChevronRight size={16} className="text-gray-400" />
                </button>

                <button
                  type="button"
                  onClick={handleCartClick}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                >
                  <span className="flex items-center gap-3">
                    <FiShoppingBag size={18} className="text-gray-500" />
                    <span>Cart</span>
                  </span>

                  <span className="flex items-center gap-2">
                    {cartCount > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F59E0B] px-1.5 text-[10px] font-bold text-white">
                        {cartCount}
                      </span>
                    )}

                    <FiChevronRight
                      size={16}
                      className="text-gray-400"
                    />
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {loginOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLogin}
              className="fixed inset-0 z-[1300] bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed left-1/2 top-1/2 z-[1400] w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] bg-[#FFFDF9] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:p-10"
            >
              <button
                type="button"
                onClick={closeLogin}
                aria-label="Close login"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-xl text-gray-500 transition hover:bg-black/10 hover:text-black"
              >
                <FiX />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-lg">
                <FiUser size={27} />
              </div>

              <h2 className="mt-6 text-center text-3xl font-black text-gray-900">
                Welcome Back
              </h2>

              <p className="mt-2 text-center text-sm text-gray-500">
                Login to continue your coffee journey.
              </p>

              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  closeLogin();
                }}
              >
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-4 focus:ring-black/10"
                />

                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-4 focus:ring-black/10"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-black py-4 font-bold text-white transition hover:bg-gray-800 hover:shadow-lg"
                >
                  Login
                </button>
              </form>

              <button
                type="button"
                onClick={closeLogin}
                className="mt-5 w-full text-sm font-medium text-gray-500 transition hover:text-black"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {signupOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSignup}
              className="fixed inset-0 z-[1300] bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed left-1/2 top-1/2 z-[1400] w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] bg-[#FFFDF9] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:p-10"
            >
              <button
                type="button"
                onClick={closeSignup}
                aria-label="Close signup"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-xl text-gray-500 transition hover:bg-black/10 hover:text-black"
              >
                <FiX />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-lg">
                <FiUser size={27} />
              </div>

              <h2 className="mt-6 text-center text-3xl font-black text-gray-900">
                Create Account
              </h2>

              <p className="mt-2 text-center text-sm text-gray-500">
                Join Coco Beanz and enjoy every moment.
              </p>

              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  closeSignup();
                }}
              >
                <input
                  type="text"
                  placeholder="Full name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-4 focus:ring-black/10"
                />

                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-4 focus:ring-black/10"
                />

                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-4 focus:ring-black/10"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-black py-4 font-bold text-white transition hover:bg-gray-800 hover:shadow-lg"
                >
                  Create Account
                </button>
              </form>

              <button
                type="button"
                onClick={closeSignup}
                className="mt-5 w-full text-sm font-medium text-gray-500 transition hover:text-black"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}