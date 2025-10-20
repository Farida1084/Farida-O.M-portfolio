import React from 'react';
import { FaUser, FaEnvelope, FaRegCommentDots, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="bg-slate-50 min-h-screen w-full flex items-center justify-center px-6 pt-24 pb-24">
      <div className="max-w-3xl w-full bg-white shadow-xl rounded-2xl p-8">
        {/* Titel */}
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 text-center mb-4">
          Let’s Collaborate
        </h1>
        <p className="text-center text-gray-600 mb-8">
          I’m open to exciting internships, job opportunities and collaborations.
          Let’s create user-friendly, accessible digital experiences together!
        </p>

        {/* Formulär */}
        <form className="flex flex-col gap-4">
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Your Name"
              required
              className="border border-gray-300 p-3 pl-10 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="border border-gray-300 p-3 pl-10 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
          </div>

          <div className="relative">
            <FaRegCommentDots className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Subject"
              required
              className="border border-gray-300 p-3 pl-10 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
          </div>

          <textarea
            placeholder="Your Message"
            required
            className="border border-gray-300 p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
          <button
            type="submit"
            className="bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition font-medium text-lg"
          >
            Send Message
          </button>
        </form>

        {/* Direkt e-post */}
        <div className="text-center mt-8 text-gray-600">
          Prefer email? Reach me directly at{' '}
          <a
            href="mailto:farida1084@gmail.com"
            className="text-blue-600 underline hover:text-blue-500"
          >
            farida1084@gmail.com
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://www.linkedin.com/in/faridaourom%C3%B6llah/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <FaLinkedin size={30} />
          </a>
          <a
            href="https://github.com/Farida1084?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-800 transition"
          >
            <FaGithub size={30} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
