import React from "react";
import { Link } from "react-router-dom";
import { FaFigma, FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiTailwindcss, SiJavascript } from "react-icons/si";
import projectPreview from "../assets/project.jpg";

const Home = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 pt-24">
      {/* HERO SECTION */}
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6 pb-24">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          HI, I’M <span className="text-amber-400">FARIDA O.M</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl">
          A UX/UI Designer with front-end development skills, passionate about
          creating meaningful, accessible, and visually engaging digital
          experiences that connect people and technology.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <Link
            to="/projects"
            className="bg-amber-400 text-black px-6 py-3 rounded-full font-medium hover:bg-amber-500 hover:scale-105 transition-all duration-300"
          >
            See my projects
          </Link>
          <Link
            to="/contact"
            className="bg-gray-800 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 transition-all duration-300"
          >
            Let’s Collaborate
          </Link>
        </div>
      </div>

      {/* SKILLS & FEATURED PROJECT SECTION */}
      <section className="bg-slate-900 text-white py-24 rounded-3xl shadow-inner mx-auto max-w-6xl px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          {/* LEFT — Skills & Tools */}
          <div className="flex flex-col justify-between">
            <h2 className="text-3xl font-semibold text-amber-400 mb-10 text-center lg:text-left">
              Skills & Tools
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {/* UX/UI Design */}
              <div className="bg-slate-800 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-700 transition h-full">
                <FaFigma size={36} className="text-amber-400 mb-3" />
                <h3 className="text-xl font-semibold mb-2">UX / UI Design</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Designing intuitive and inclusive experiences focused on user
                  needs. I enjoy turning research insights into clear, engaging
                  interfaces that help people achieve their goals with ease.
                </p>
              </div>

              {/* Frontend Development */}
              <div className="bg-slate-800 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-700 transition h-full">
                <FaReact size={36} className="text-amber-400 mb-3" />
                <h3 className="text-xl font-semibold mb-2">
                  Front-End Development
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Building responsive, accessible, and modern web interfaces
                  using React, JavaScript, and Tailwind CSS. I enjoy bringing
                  design ideas to life through clean, maintainable code.
                </p>
              </div>
            </div>

            {/* Tools */}
            <div className="bg-slate-800 rounded-2xl p-6 hover:bg-slate-700 transition text-center flex flex-col justify-center">
              <h3 className="text-lg font-semibold mb-6">Tools I Use</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 text-center">
                <div className="flex flex-col items-center gap-2">
                  <FaFigma size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">Figma</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <FaReact size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">React</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SiJavascript size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">JavaScript</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SiTailwindcss size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">Tailwind</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <FaHtml5 size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">HTML5</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <FaCss3Alt size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">CSS3</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Featured Project */}
          <div className="flex flex-col justify-between">
            <h2 className="text-3xl font-semibold text-amber-400 mb-10 text-center lg:text-left">
              Collaborative Projects
            </h2>

            <div className="bg-slate-800 rounded-2xl p-6 hover:bg-slate-700 transition flex flex-col justify-between h-full">
              <img
                src={projectPreview}
                alt="Featured Project"
                className="rounded-xl shadow-md hover:scale-[1.02] transition mb-6"
              />
              <div className="flex flex-col justify-between flex-grow">
                <h3 className="text-2xl font-semibold mb-3">
                  UX/UI and Front-End Team Projects
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  During my studies, I collaborated with classmates on projects
                  such as a wellness app for mindfulness and an e-commerce
                  website. These experiences helped us combine design and
                  development skills, solve challenges together, and create
                  functional, user-friendly digital experiences. I learned the
                  value of teamwork and close collaboration between designers
                  and developers.
                </p>
                <Link
                  to="/projects"
                  className="text-amber-400 font-medium hover:underline mt-auto"
                >
                  View all projects →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="text-center mt-24 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let’s create something meaningful together.
        </h2>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Whether you’re improving an existing product or starting something new,
          I’d love to collaborate and bring your vision to life.
        </p>
        <Link
          to="/contact"
          className="bg-amber-400 text-black px-8 py-3 rounded-full font-medium hover:bg-amber-500 transition"
        >
          Let’s Collaborate
        </Link>
        
      </div>
    </section>
  );
};

export default Home;
