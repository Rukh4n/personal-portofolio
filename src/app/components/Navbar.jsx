import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // Tutup menu setelah klik di mobile
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <h1 className="text-2xl font-extrabold tracking-wide text-white font-sans">
          Personal <span className="text-blue-400">Portfolio</span>
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          <li>
            <a
              href="#home"
              onClick={(e) => handleClick(e, "home")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={(e) => handleClick(e, "about")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              onClick={(e) => handleClick(e, "services")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#portfolio"
              onClick={(e) => handleClick(e, "portfolio")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              href="#testimonial"
              onClick={(e) => handleClick(e, "testimonial")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Testimonial
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, "contact")}
              className="hover:text-blue-400 transition-colors duration-300"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-lg font-medium">
            <li>
              <a
                href="#home"
                onClick={(e) => handleClick(e, "home")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleClick(e, "about")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleClick(e, "services")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={(e) => handleClick(e, "portfolio")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#testimonial"
                onClick={(e) => handleClick(e, "testimonial")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                Testimonial
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => handleClick(e, "contact")}
                className="hover:text-blue-400 transition-colors duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
