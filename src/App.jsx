import React, { use } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AOS from "aos";
import "aos/dist/aos.css"; // You can also use <link> for styles
import { useEffect } from "react";
const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: true,
    });
  });
  return (
    <main>
      <img
        className="absolute top-0 right-0 opacity-60 -z-10"
        src="./src/assets/gradient.png"
        alt="gradient"
      />
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-1%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10]"></div>
      <Header />
      <Hero />
    </main>
  );
};

export default App;
