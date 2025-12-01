// src/components/Hero.js
import React from "react";
import Typewriter from "typewriter-effect";
import pic from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="bg-green-50 py-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Text Section */}
        <div className="md:w-1/2 mb-10 md:mb-0">

          {/* Typewriter Heading */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 leading-tight mb-4 min-h-[90px]">
            <Typewriter
              options={{
                strings: ["Natural Healing,", "Lasting Wellness."],
                autoStart: true,
                loop: true,
                delay: 70,
                deleteSpeed: 40,
                pauseFor: 1500,
              }}
            />
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mb-6">
            Discover the gentle power of <b>Homeopathy</b> for personalized and holistic health care.
          </p>

          {/* Buttons Responsive */}
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0">
            <button className="w-full sm:w-auto bg-green-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-green-700 transition duration-300 shadow-xl">
              Book a Consultation
            </button>
            <a
              href="#services"
              className="w-full sm:w-auto text-green-600 px-6 py-3 text-lg font-semibold border-2 border-green-600 rounded-full hover:bg-green-100 transition duration-300 text-center"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="w-[70%] max-w-md h-auto bg-gray-300 rounded-lg shadow-2xl flex items-center justify-center">
            <img
              className="rounded-[30px] w-full h-full object-cover"
              src={pic}
              alt="Doctor Profile"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
