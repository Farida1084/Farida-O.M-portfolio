import React from "react";
import profil from "../assets/profile2.png";

const About = () => {
  return (
    <section className="bg-slate-50 min-h-screen w-full px-6 pt-24 pb-24 text-slate-800">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* 🔹 Profile Image */}
        <div className="flex justify-center">
          <img
            src={profil}
            alt="Farida Ouro Möllah"
            className="rounded-2xl w-72 md:w-96 object-cover shadow-lg hover:scale-105 transition duration-500"
          />
        </div> 

        {/* 🔹 Text Content */}
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl font-bold text-slate-900">About Me</h1>

          <p className="text-gray-700 text-lg leading-relaxed">
            My name is Farida Ouro Möllah. I began my career in healthcare, where I learned the importance of empathy, clear communication and supporting people in vulnerable situations. That experience shaped how I approach UX design and taught me to always start by understanding people and their needs.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            When I moved into UX and UI design, I found a space where I could combine creativity with empathy. I love creating experiences that feel natural, intuitive and meaningful. For me, design is about solving real problems and making technology feel more human.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            My colleagues often describe me as empathetic, reliable and someone who works well in a team. I enjoy collaborating with others, sharing ideas and building things together that have a real purpose.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            Although I have experience in frontend development, my main focus is on UX design. I enjoy every part of the process, from research and user testing to creating designs that are both accessible and visually engaging. Designing something that can grow, evolve and make a difference is what motivates me.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            Outside of work, I find joy in cooking and spending time with my family. When I need to recharge or find inspiration, I like to travel alone and reconnect with myself. These moments remind me why I love creating experiences that bring comfort and simplicity into people’s lives.
          </p>

          <div className="flex gap-4 mt-4">
            <a
              href="/contact"
              className="bg-amber-400 text-slate-900 px-6 py-3 rounded-full font-medium hover:bg-amber-500 hover:scale-105 transition-all duration-300"
            >
             Let’s Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
