import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-gray-900">
          LeadDesk
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-10 text-[15px] font-medium text-gray-700 lg:flex">
          <li><a href="#features" className="hover:text-indigo-600 transition">Features</a></li>
          <li><a href="#about" className="hover:text-indigo-600 transition">About</a></li>
          <li><a href="#contact" className="hover:text-indigo-600 transition">Contact</a></li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/login"
            className="font-medium text-gray-700 hover:text-indigo-600 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">
          <div className="flex flex-col gap-5 p-5">

            <a href="#features" onClick={() => setIsOpen(false)}>
              Features
            </a>

            <a href="#about" onClick={() => setIsOpen(false)}>
              About
            </a>

            <a href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>

            <Link to="/login" onClick={() => setIsOpen(false)}>
              Login
            </Link>

            <Link
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="rounded-xl bg-indigo-600 py-3 text-center font-medium text-white"
            >
              Get Started
            </Link>

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;