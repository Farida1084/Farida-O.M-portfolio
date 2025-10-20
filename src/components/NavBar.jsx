import { Link } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import profile from "../assets/profile2.png"
import { motion, AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-slate-800 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* 🔹 Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={profile}
              className="h-16 w-auto bg-amber-300 rounded-e-full"
              alt="Farida Logo"
            />
          </Link>

          {/* 🔹 Desktop links */}
          <div className="hidden md:flex items-center gap-5">
            {["Home", "About", "Projects", "Contact"].map((page) => (
              <Link
                key={page}
                to={`/${page.toLowerCase() === "home" ? "" : page.toLowerCase()}`}
                className="py-1 px-3 text-lg font-light text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
              >
                {page}
              </Link>
            ))}
          </div>

          {/* 🔹 Hamburger button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={toggleMenu}
          >
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* 🔹 Mobile Menu (Animated Overlay) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-slate-900 bg-opacity-95 flex flex-col items-center justify-center gap-6 py-12 fixed top-16 left-0 w-full shadow-lg"
          >
            {["Home", "About", "Projects", "Contact"].map((page) => (
              <Link
                key={page}
                to={`/${page.toLowerCase() === "home" ? "" : page.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-white text-xl font-medium hover:text-sky-300 transition"
              >
                {page}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
