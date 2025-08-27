import React from "react";
import { IoDiamondOutline } from "react-icons/io5";
import { FaExternalLinkAlt } from "react-icons/fa";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)] overflow-hidden">
      {/* Left Section (Text + Buttons) */}
      <div
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        className="flex-shrink-0 max-w-xl ml-[5%] z-10 mt-10 lg:mt-0"
      >
        {/* Gradient pill */}
        <div
          className="relative inline-flex items-center gap-2 px-6 py-2 rounded-full 
                     bg-gradient-to-r from-[#e99b63] to-[#ffcc99] 
                     shadow-[0_0_20px_rgba(233,155,99,0.8)]"
        >
          <IoDiamondOutline className="text-white text-lg drop-shadow-md" />
          <span className="text-black text-xl font-semibold tracking-wide">
            Introducing
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-6 mb-6 leading-snug font-bold">
          EMAIL for
          <br />
          Developers
        </h1>

        {/* Subtext */}
        <p className="capitalize text-lg sm:text-xl md:text-2xl lg:text-xl text-gray-400 max-w-[30rem] leading-7">
          the best way to reach humans instead of spam folders, deliver
          transactional marketing emails at scale
        </p>

        {/* Buttons */}
        <div className="flex gap-5 mt-8 flex-wrap">
          {/* Documentation Button (black & white theme) */}
          <a
            href="#"
            className="flex items-center gap-2 text-lg md:text-xl font-semibold
                       bg-gradient-to-r from-[#1a1a1a] to-[#333333] text-white px-6 py-3 
                       rounded-full shadow-lg transition-all duration-300 ease-in-out
                       hover:scale-110 hover:shadow-[0_0_25px_#ffffff] group"
          >
            Documentation
            <FaExternalLinkAlt className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          {/* Get Started Button (orange theme) */}
          <a
            href="#"
            className="flex items-center gap-2 text-lg md:text-xl font-semibold
                       bg-gradient-to-r from-[#e99b63] to-[#ffcc99] text-black px-6 py-3 
                       rounded-full shadow-lg transition-all duration-300 ease-in-out
                       hover:scale-110 hover:shadow-[0_0_25px_#e99b63] group"
          >
            Get Started
            <FaExternalLinkAlt className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Right Section (Spline 3D Model) */}
      <div className="w-full lg:w-[55%] h-[400px] lg:h-[600px] flex justify-center items-center -mt-10 lg:-mt-20">
        <Spline
          data-aos="zoom-in-right"
          scene="https://prod.spline.design/inaVMWKZJwM641B4/scene.splinecode"
        />
      </div>
    </main>
  );
};

export default Hero;
