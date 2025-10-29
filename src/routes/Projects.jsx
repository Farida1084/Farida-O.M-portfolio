import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaTools, FaLightbulb, FaTimes } from "react-icons/fa";

// Import images
import zenbook from "../public/ZenBook Duo 14.png";
import nokia from "../public/Nokia XR21.png";
import minimart from "../public/Minimart.png";
import ipad from "../public/iPad Pro 2020.png";

// Project Data
const projects = [
  {
    id: 1,
    type: "uxui",
    title: "Valeria: Wellness App",
    desc: "A UX/UI case study focused on designing a mindfulness and wellness app that promotes balance through meditation, breathing, and yoga exercises.",
    shortDesc: "Meditation: short guided sessions for beginners. Breathing exercises: different techniques for daily routines. Yoga videos: varying lengths (15-60 min) to fit everyday schedules.",
    image: nokia,
    tools: ["Figma", "User Research", "Design System"],
    learned: "Learned to design for emotional engagement, structure user flows around wellbeing, and maintain clarity in cross-team collaboration.",
    caseStudy: "https://www.figma.com/design/HHi0I2dUvzwIe2B9gOBD3L/Interactive-prototype?node-id=0-1",
    prototype: "https://www.figma.com/proto/HHi0I2dUvzwIe2B9gOBD3L/Interactive-prototype",
  },
  {
    id: 2,
    type: "uxui",
    title: "Coconnect Website",
    desc: "In this project, I and one of my classmate worked closely with developers to ensure designs were technically feasible. We aimed to create a clear, intuitive user experience while maintaining design consistency.",
    shortDesc: "A responsive website concept built with classmates, focusing on clear communication and seamless handoff between design and development",
    image: zenbook,
    tools: ["Figma", "FigJam"],
    learned: "Enhanced design-to-dev communication and learned to adapt UI decisions based on technical constraints.",
    caseStudy: "https://www.figma.com/design/SFdERj7JKmPeQs4d4iNwLQ/Untitled",
    prototype: "https://www.figma.com/proto/SFdERj7JKmPeQs4d4iNwLQ/Untitled",
  },
  {
    id: 3,
    type: "frontend",
    title: "Minimart E-Commerce Platform",
    desc: " A responsive e-commerce web app built collaboratively in a team using React and Vite, designed in Figma and developed with a strong focus on usability, structure, and clean, maintainable code.",
    shortDesc: "A responsive website concept built with classmates, focusing on clear communication and seamless handoff between design and development,",
    image: minimart,
    tools: ["React", "Context API", "FakeStore API", "Git & GitHub"],
    learned: "Improved skills in state management, API handling, and teamwork in frontend environments.",
    caseStudy: "https://group5webshop.netlify.app/",
  },
  {
    id: 4,
    type: "frontend",
    title: "Todo App",
    desc: "A simple yet polished to-do app built in React with local storage to persist user data.",
    shortDesc: "Lightweight productivity tool with persistent task management.",
    image: ipad,
    tools: ["React", "TailwindCSS", "Framer Motion"],
    learned: "Learned to structure reusable components and handle local state.",
    caseStudy: "https://todo-applikation-i-react.vercel.app/",
  },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [filtered, setFiltered] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const results =
      filter === "all" ? projects : projects.filter((p) => p.type === filter);
    setFiltered(results);
  }, [filter]);

  return (
    <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-slate-100 min-h-screen pt-28 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">
            Selected <span className="text-amber-400">Work</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A selection of my UX/UI design explorations and front-end builds, 
             where thoughtful design meets functionality and collaboration.
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-14 space-x-8 border-b border-slate-700 pb-3">
          {[
            { key: "all", label: "All" },
            { key: "uxui", label: "UX / UI Design" },
            { key: "frontend", label: "Frontend" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`pb-2 text-lg font-medium transition-all relative ${
                filter === key
                  ? "text-amber-400 after:w-full"
                  : "text-slate-400 hover:text-slate-200 after:w-0"
              } after:content-[''] after:absolute after:h-[2px] after:bg-amber-400 after:bottom-0 after:left-0 after:transition-all after:duration-300`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 auto-rows-fr"
          >
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer bg-slate-900 rounded-2xl border border-slate-800 shadow-md hover:shadow-amber-500/20 transition-all duration-300 overflow-hidden group flex flex-col"
              >
                {/* Image */}
                <div className="relative w-full h-64 flex items-center justify-center overflow-hidden bg-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="max-h-full object-contain transform group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-50 transition" />
                </div>

                {/* Text */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-amber-400 transition">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-2 flex-grow">
                    {project.shortDesc}
                  </p>
                  <span className="text-amber-400 text-sm font-medium mt-auto">
                    View details →
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* More Projects */}
        <p className="text-center text-slate-400 mt-16 text-lg">
          More projects coming soon...
        </p>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Content */}
            <motion.div
              className="fixed z-50 inset-0 flex items-center justify-center px-4"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-700 shadow-2xl max-w-3xl w-full overflow-hidden relative">
                {/* Close */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
                >
                  <FaTimes size={20} />
                </button>

                {/* Image */}
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-contain bg-slate-800"
                />

                {/* Content */}
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-3 text-amber-400">
                    {selectedProject.title}
                  </h2>
                  <p className="text-slate-300 mb-4 leading-relaxed">
                    {selectedProject.desc}
                  </p>

                  {/* Tools */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-amber-400 font-medium mb-2">
                      <FaTools /> <span>Tools Used</span>
                    </div>
                    <ul className="flex flex-wrap gap-2 text-xs text-slate-300">
                      {selectedProject.tools.map((tool, i) => (
                        <li
                          key={i}
                          className="bg-slate-800 border border-slate-700 px-2 py-1 rounded-md"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Learnings */}
                  <div className="mb-8">
                    <div className="flex items-center gap-2 text-amber-400 font-medium mb-2">
                      <FaLightbulb /> <span>What I Learned</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {selectedProject.learned}
                    </p>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={selectedProject.caseStudy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 px-6 py-2 rounded-full font-medium shadow-md transition"
                    >
                      {selectedProject.type === "uxui"
                        ? "View Case Study"
                        : "View Live Project"}{" "}
                      <FaExternalLinkAlt size={13} />
                    </a>

                    {selectedProject.type === "uxui" && selectedProject.prototype && (
                      <a
                        href={selectedProject.prototype}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-amber-400 text-amber-400 px-6 py-2 rounded-full font-medium hover:bg-amber-400 hover:text-slate-900 transition"
                      >
                        View Prototype <FaExternalLinkAlt size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
