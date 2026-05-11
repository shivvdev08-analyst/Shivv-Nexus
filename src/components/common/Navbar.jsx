import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Resume", path: "/resume" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="w-full px-4 md:px-10 pt-6 fixed top-0 left-0 z-50">
      
      <div className="max-w-7xl mx-auto bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-5 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <span className="text-3xl">
            ⚡
          </span>

          <h1 className="text-2xl md:text-4xl font-bold text-white">
            SHIVV NEXUS
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
            >
              {link.name}
            </Link>
          ))}

          <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300">
            Admin
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-[#111827]/95 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex flex-col gap-6">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg text-gray-300 hover:text-cyan-400 transition duration-300"
              >
                {link.name}
              </Link>
            ))}

            <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold">
              Admin
            </button>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;