// src/components/Footer.jsx
import React from "react";
import { FaLinkedin, FaGithub, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white py-8">
      <div className="w-full px-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
        {/* Text och Location */}
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Farida Ouro Möllah. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm">
            <FaMapMarkerAlt className="text-amber-400" size={14} />
            <span>Stockholm, Sweden</span>
          </div>
        </div>

        {/* Sociala ikoner */}
        <div className="flex gap-6 text-gray-300">
          <a
            href="https://se.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://github.com/Farida1084?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaGithub size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
