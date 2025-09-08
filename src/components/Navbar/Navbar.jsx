import React, { useState } from 'react';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] text-[#f4f5f3] shadow-md sticky top-0 z-50 ">
      <div className="container   flex justify-between items-center">
        <div className="text-xl w-64 bg-white font-bold cursor-pointer">
          <Link to="/"><img src="/logo/tattvam.png" alt="Tattvam Village" className="h-30 ml-15" /></Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 mr-70 text-xl font-serif ">
          <li><a href="/about" className="hover:text-yellow-400 transition">About</a></li>
          <li><a href="/overview" className="hover:text-yellow-400 transition">Overview</a></li>
          <li><a href="/floor-plan" className="hover:text-yellow-400 transition">Floor Plan</a></li>
          <li><a href="/price" className="hover:text-yellow-400 transition">Price</a></li>
          <li><a href="/site-plan" className="hover:text-yellow-400 transition">Site Plan</a></li>
          <li><a href="/amenities" className="hover:text-yellow-400 transition">Amenities</a></li>
          <li><a href="/location" className="hover:text-yellow-400 transition">Location</a></li>
          <li><a href="/contact" className="hover:text-yellow-400 transition">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-gray-800 text-center space-y-4 py-4">
          <li><a href="#about" className="block hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#stores" className="block hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Stores</a></li>
          <li><a href="#amenities" className="block hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Amenities</a></li>
          <li><a href="#location" className="block hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Location</a></li>
          <li><a href="#contact" className="block hover:text-yellow-400 transition" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
