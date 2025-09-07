import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';

function App() {
  return (  
    <div  className="min-h-screen bg-contain bg-center"
      style={{ backgroundImage: "url('/logo/logo1.png')" }}>
      <Navbar />
     <Home />

    

      <section id="stores" className="bg-gray-100 p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Stores & Brands</h2>
        {/* You can create cards or grid to showcase brands */}
      </section>

      <section id="amenities" className="container mx-auto p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Amenities & Facilities</h2>
        {/* List amenities with icons */}
      </section>

      <section id="location" className="bg-gray-100 p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Location</h2>
        {/* Embed Google Map */}
        <div className="w-full h-64">
          <iframe
            title="Mall Location"
            src="https://www.google.com/maps/embed?pb=[your-map-embed-code]"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <section id="gallery" className="container mx-auto p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Gallery</h2>
        {/* Image grid or slider */}
      </section>

      <section id="contact" className="bg-gray-900 text-white p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded" />
          <textarea placeholder="Your Message" className="w-full p-3 rounded"></textarea>
          <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded font-semibold w-full">Send Message</button>
        </form>
      </section>

      <footer className="bg-gray-800 text-gray-400 text-center p-4">
        &copy; {new Date().getFullYear()} MallName. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
