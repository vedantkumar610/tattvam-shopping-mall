import React, { useState } from 'react';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on link click (mobile)
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] text-[#f4f5f3] shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center h-20">

        {/* Logo */}
        <div className="flex-shrink-0  bg-white cursor-pointer">

          <Link >

            <img src="/logo/tattvam.png" alt="Tattvam Village" className="lg:h-20 h-16 md:h-16  " />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 lg:text-lg  md:text-sm font-serif">

          <li><Link to="/home" className="hover:text-yellow-400 transition">Home</Link></li>
          <li><Link to="/about" className="hover:text-yellow-400 transition">About</Link></li>
          {/* <li><Link to="/overview" className="hover:text-yellow-400 transition">Overview</Link></li> */}
          <li><Link to="/floor-plan" className="hover:text-yellow-400 transition">Floor Plan</Link></li>
          <li><Link to="/price" className="hover:text-yellow-400 transition">Price</Link></li>
          {/* <li><Link to="/site-plan" className="hover:text-yellow-400 transition">Site Plan</Link></li> */}

          <li><Link to="/amenities" className="hover:text-yellow-400 transition">Amenities</Link></li>
          <li><Link to="/location" className="hover:text-yellow-400 transition">Location</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(prev => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="focus:outline-none"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              </svg>
              
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-max-h duration-500 ease-in-out overflow-hidden ${isOpen ? "max-h-96" : "max-h-0"}`}>
        <ul className="bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] text-center text-lg space-y-4 py-4">
          <li>

            <Link to="/home" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Home
            </Link>
          </li>
          <li>

            <Link to="/about" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              About
            </Link>
          </li>

          {/* <li>
            <Link to="/overview" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Overview
            </Link>
          </li> */}

          <li>
            <Link to="/floor-plan" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Floor Plan
            </Link>
          </li>
          <li>
            <Link to="/price" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Price
            </Link>
          </li>

          {/* <li>
            <Link to="/site-plan" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Site Plan
            </Link>
          </li> */}

          <li>
            <Link to="/amenities" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Amenities
            </Link>
          </li>
          <li>
            <Link to="/location" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Location
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={handleLinkClick} className="block hover:text-yellow-400 transition">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
