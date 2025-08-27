// Header.jsx
import { IoMenu } from "react-icons/io5";
const Header = () => {
  const toggle = () => {
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.remove("hidden");
    } else {
      mobileMenu.classList.add("hidden");
    }
  };
  return (
    <header className="flex justify-between items-center px-4 py-4 lg:px-20">
      <h1
        data-aos="fade-down"
        data-aos-easing="linear"
        data-aos-duration="1500"
        className="text-2xl md:text-3xl lg:text-4xl m-0 tracking-wide font-light"
      >
        ADITYA YADAV
      </h1>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-7">
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="500"
          className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50"
          href="https://github.com/adityay04"
          target="_blank"
        >
          PROJECTS
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
          className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50"
          href="https://kyanaamrakhu.netlify.app/"
          target="_blank"
        >
          ABOUT ME
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1500"
          className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50"
          href="https://kyanaamrakhu.netlify.app/"
          target="_blank"
        >
          CONTACT
        </a>
        <a
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2000"
          className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50"
          href="https://www.linkedin.com/in/aditya-yadav2005/"
          target="_blank"
        >
          MY LinkedIn
        </a>
      </nav>

      {/* Better Transition Button */}
      <button
        className="hidden md:block bg-white text-black px-6 py-2 rounded-lg font-medium
                   transition-all duration-300 ease-in-out
                   hover:bg-[#e99b63] hover:text-black hover:rounded-2xl"
      >
        Sign In
      </button>
      <button onClick={toggle} className="md:hidden text-3xl p-2 z-50">
        <IoMenu />
      </button>
      <div
        id="mobileMenu"
        className="hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-80 backdrop:blur-md"
      >
        <nav className="flex flex-col items-center gap-7 cursor-pointer">
          <ul className="md:hidden">
            <li className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50">
              PROJECTS
            </li>
            <li className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50">
              ABOUT ME
            </li>
            <li className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50">
              CONTACT
            </li>
            <li className="text-xl tracking-wider transition-colors duration-300 hover:text-[#e99b63] z-50">
              MY LinkedIn
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
