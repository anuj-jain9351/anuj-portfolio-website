import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false); // mobile menu close after click
    }
  };

  return (
    <div
      className={`flex justify-between items-center px-6 md:px-16 h-20 w-full shadow-lg border-b 
      ${darkMode ? "bg-black border-gray-700 text-white" : "bg-white border-gray-300 text-black"}`}
    >
      {/* Logo */}
      <Link to="/" className="font-bold text-xl">
        Portfolio
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6 font-semibold">

        <button onClick={() => scrollToSection("about")} className="hover:text-blue-500">About</button>
        <button onClick={() => scrollToSection("textStack")} className="hover:text-blue-500">Tech Stack</button>
        <button onClick={() => scrollToSection("education")} className="hover:text-blue-500">Education</button>
        <button onClick={() => scrollToSection("experience")} className="hover:text-blue-500">Experience</button>
        <button onClick={() => scrollToSection("projects")} className="hover:text-blue-500">Projects</button>
        <button onClick={() => scrollToSection("login")} className="hover:text-blue-500">Contact</button>

        {/* Dark Mode Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-4 px-4 py-1 rounded-full border hover:bg-blue-500 hover:text-white transition"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`absolute top-20 left-0 w-full flex flex-col items-center gap-6 py-6 shadow-lg md:hidden
          ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}
        >
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("textStack")}>Tech Stack</button>
          <button onClick={() => scrollToSection("education")}>Education</button>
          <button onClick={() => scrollToSection("experience")}>Experience</button>
          <button onClick={() => scrollToSection("projects")}>Projects</button>
          <button onClick={() => scrollToSection("login")}>Contact</button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-1 rounded-full border"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Navbar;