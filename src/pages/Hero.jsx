import React from "react";
import HeroImg from "../assets/hero1.png";

const Hero = () => {
  return (
    <div className="w-full md:h-screen h-auto bg-gradient-to-tr from-indigo-500/20 via-sky-600/20 to-purple-700/30 flex items-end justify-center md:px-16 sm:px-10 px-4 pt-[10ch] pb-8">
      
      <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10 ">
        
        {/* Left: Text Section */}
        <div className="md:w-[45%] w-full space-y-6 md:space-y-8 ">
          <div className="space-y-2">
            <p className="text-lg md:text-2xl font-medium text-neutral-600">
              The leader in online learning
            </p>
            <h1 className="text-5xl md:text-[5rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-600 to-purple-700 leading-tight">
              Join Today & Start Learning
            </h1>
          </div>
          <p className="text-lg text-neutral-800 md:pr-16">
            The best place to discover new learning resources, books, and courses.
          </p>
          <div className="flex items-center gap-6 flex-wrap">
            <button className="bg-gradient-to-tr from-indigo-500 via-sky-600 to-purple-700 text-white font-semibold py-3 px-8 rounded-full hover:scale-105 transition duration-300">
              Get Started
            </button>
            <button className="border border-neutral-800 text-neutral-800 font-semibold py-3 px-8 rounded-full hover:bg-neutral-800 hover:text-white transition duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Right: Image Section */}
        <div className="md:w-[50%] w-full flex items-end justify-end">
          <img
            src={HeroImg}
            alt="Hero"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
