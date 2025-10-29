import React from "react";
import { Link } from "react-router-dom";
import { FaFigma, FaReact, FaHtml5, FaCss3Alt, FaGithub, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiJavascript } from "react-icons/si";
import projectPreview from "../assets/project.jpg";

const Home = () => {
  return (
    <main className="bg-black text-white">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
          HI, I’M <span className="text-amber-400">FARIDA O.M</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
          A UX/UI Designer with front-end development skills, passionate about
          creating meaningful, accessible, and visually engaging digital
          experiences that connect people and technology.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/projects"
            className="bg-amber-400 text-black px-6 py-3 rounded-full font-medium hover:bg-amber-500 hover:scale-105 transition-all duration-300"
          >
            See My Projects
          </Link>
          <Link
            to="/contact"
            className="bg-gray-800 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 transition-all duration-300"
          >
            Let’s Collaborate
          </Link>
        </div>
      </section>

      {/* SKILLS & PROJECTS */}
      <section className="bg-slate-900 text-white py-24 rounded-t-3xl shadow-inner px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-stretch">

          {/* LEFT — Skills & Tools */}
          <div className="flex flex-col justify-between">
            <h2 className="text-3xl font-semibold text-amber-400 mb-10 text-center lg:text-left">
              Skills & Tools
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">

              {/* UX/UI Design */}
              <div className="bg-slate-800 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-700 transition h-full shadow-md">
                <FaFigma size={40} className="text-amber-400 mb-3" />
                <h3 className="text-xl font-semibold mb-2">UX / UI Design</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Designing intuitive, accessible, and human-centered experiences
                  that transform complex ideas into simple, elegant interfaces.
                </p>
              </div>

              {/* Front-End */}
              <div className="bg-slate-800 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-slate-700 transition h-full shadow-md">
                <FaReact size={40} className="text-amber-400 mb-3" />
                <h3 className="text-xl font-semibold mb-2">
                  Front-End Development
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Developing responsive, modern web interfaces using React,
                  JavaScript, and Tailwind CSS. I bring design ideas to life
                  through clean, maintainable code.
                </p>
              </div>
            </div>

            {/* Tools */}
            <div className="bg-slate-800 rounded-2xl p-6 text-center hover:bg-slate-700 transition shadow-md">
              <h3 className="text-lg font-semibold mb-6 text-amber-400">
                Technologies
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-6 text-center">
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
                  <span className="text-xs text-gray-300">JS</span>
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
                <div className="flex flex-col items-center gap-2">
                  <FaGithub size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">Github</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <FaGitAlt size={28} className="text-amber-400" />
                  <span className="text-xs text-gray-300">Git</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Project */}
          <div className="flex flex-col justify-between">
            <h2 className="text-3xl font-semibold text-amber-400 mb-10 text-center lg:text-left">
              Projects
            </h2>

            <div className="bg-slate-800 rounded-2xl p-6 hover:bg-slate-700 transition flex flex-col justify-between h-full shadow-md">
              <img
                src={projectPreview}
                alt="Featured Project"
                className="rounded-xl shadow-lg hover:scale-[1.02] transition mb-6"
              />
              <div className="flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold mb-3">
                  UX/UI and Front-End Projects
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Collaborated on UX/UI and development projects like a wellness
                  app and an e-commerce platform, blending creativity, usability,
                  and teamwork to deliver user-friendly digital products.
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

      {/* CTA */}
      <section className="text-center py-16 px-6  rounded-none shadow-inner max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let’s create something meaningful together.
        </h2>
        <p className="text-gray-400 mb-6 max-w-xl mx-auto leading-relaxed">
          I’d love to collaborate on something meaningful, something that not only looks good but also makes a difference for people.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-amber-400 text-black px-8 py-3 rounded-full font-medium hover:bg-amber-500 hover:scale-105 transition-all duration-300"
        >
          Let’s Collaborate
        </Link>
      </section>
    </main>
  );
};

export default Home;
