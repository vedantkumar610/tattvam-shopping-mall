import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] text-white py-10 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">About Tattvam Village</h3>
          <p className="text-md">
            Experience the perfect blend of retail, dining, and entertainment in Indore’s newest lifestyle destination. Explore stores, enjoy dining options, and make lasting memories.
          </p>
        </div>
        
        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#stores" className="hover:text-yellow-500 transition">Store Directory</a></li>
            <li><a href="#movie-bookings" className="hover:text-yellow-500 transition">Movie Bookings</a></li>
            <li><a href="#dining" className="hover:text-yellow-500 transition">Dining</a></li>
            <li><a href="#contact" className="hover:text-yellow-500 transition">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info & Social */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Connect With Us</h3>
          <p className="text-sm mb-4">123 Mall Street, Indore, India</p>
          <p className="text-sm mb-4">info@tattvamvillage.com</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-500 transition">📘</a>
            <a href="#" className="hover:text-yellow-500 transition">🐦</a>
            <a href="#" className="hover:text-yellow-500 transition">📸</a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Tattvam Village. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
