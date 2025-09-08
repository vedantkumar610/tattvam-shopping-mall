import React from 'react';
import Hero from '../Hero/Hero';
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stores = [
  { name: 'Brand A', logo: '/images/4.jpg' },
  { name: 'Brand B', logo: '/images/1.jpg' },
  { name: 'Brand C', logo: '/images/2.jpg' },
  { name: 'Brand D', logo: '/images/1.jpg' },
];

const amenities = [
  { icon: '🅿️', title: 'Ample Parking' },
  { icon: '☕', title: 'Cafes & Restaurants' },
  { icon: '🎥', title: 'Multiplex Cinema' },
  { icon: '🛍️', title: 'Wide Range Stores' },
];

const galleryImages = [
  '/images/1.jpg', '/images/2.jpg', '/images/3.jpg', '/images/4.jpg', '/images/5.jpg', '/images/6.jpg', '/images/7.jpg', '/images/8.jpg', '/images/9.jpg', '/images/10.jpg',
  '/images/11.jpg', '/images/12.jpg', '/images/13.jpg', '/images/14.jpg', '/images/15.jpg', '/images/16.jpg', '/images/17.jpg', '/images/18.jpg', '/images/19.jpg', '/images/20.jpg', '/images/21.jpg'
];

export default function Home() {

  const [index, setIndex] = useState(0);
  const n = galleryImages.length;



  const goPrev = () => setIndex(i => (i - 1 + n) % n);
  const goNext = () => setIndex(i => (i + 1) % n);

  // keyboard support (← / →)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);


  const [currentIndex, setCurrentIndex] = useState(0);

  const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  const nextIndex = (currentIndex + 1) % galleryImages.length;

  return (
    <main className="font-sans text-gray-800">

      {/* Hero Section */}

      <Hero />


      {/* About Section */}
      <section id="about" className="flex md:grid-cols-3 container mx-auto p-10 md:p-20 gap-6 items-center">

        {/* Left Image */}
        <div className="flex justify-start">
  <img 
    src="/images/intro.png" 
    alt="Mall Logo" 
    className="hidden md:block h-[800px] w-40 object-cover rounded-lg shadow-lg" 
  />
</div>


        {/* Center Text */}
      <div className="text-center sm:w-full w-full md:w-[900px] md:text-left md:col-span-1 md:px-6 px-4">
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-frasthe">
    Tattvam Parichay
  </h2>
  <p className="mb-4 text-base  sm:text-lg md:text-lg lg:text-xl">
    Welcome to Tattvam Village—Indore’s newest crown jewel. Strategically located in the heart of the city's emerging Growth Corridor, this premium outlet mall is designed as a hub for connection, discovery, and exceptional retail experiences.
  </p>
  <p className="mb-4 text-base sm:text-lg md:text-lg lg:text-xl">
    Born from a vision to create a community-centric space, Tattvam Village beautifully blends India’s rich cultural heritage with modern convenience.
  </p>
  <p className="text-base sm:text-lg md:text-lg lg:text-xl">
    This unique harmony comes to life through a wide range of apparel, home décor, and lifestyle essentials. Enjoy diverse culinary delights and immerse yourself in a world of entertainment — from a modern multiplex to captivating live performances.
  </p>
  <p className="text-base sm:text-lg md:text-lg lg:text-xl mt-4">
    Whether you're visiting alone, with a partner, or as a family, Tattvam Village promises to be your go-to destination for lasting memories and to experience the perfect fusion of community, sustainability, and indulgence.
  </p>
</div>


        {/* Right Image */}
        <div className="flex justify-end">
  <img 
    src="/images/9.jpg" 
    alt="Mall Logo" 
    className="hidden md:block h-[1000px] w-[700px] object-cover rounded-lg " 
  />
</div>


      </section>


      <section id="tattvas" className="container mx-auto px-6 py-12 md:px-20 md:py-20 items-start">

        {/* Center Text */}
        <div className="text-center mb-20 md:text-left md:col-span-1 px-4">
  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-frasthe">
    Tattvas: The 5 elements
  </h2>
  <p className="mb-4 text-base sm:text-lg md:text-xl lg:text-2xl">
    Elements of nature— Jal, Vayu, Prithvi, Agni, and Akash. These 5 elements, known as the Tattvams, form the foundation of the universe and are intricately woven into the mall’s vision, architecture, and design.
  </p>
  <p className="text-base sm:text-lg md:text-xl lg:text-2xl">
    Each element represents a vital force, influencing the physical and spiritual experience of those who enter Tattvam Village.
  </p>
</div>


        {/* Elements Section */}
        <div className="md:col-span-2 grid grid-cols-1 gap-12">
          {/* Jal */}
          <div className="relative h-[500px] bg-cover bg-center rounded-lg shadow-lg " style={{ backgroundImage: "url('/images/14.jpg')" }}>
            <div className="absolute  bottom-20 left-0 bg-[#e4f7b8] rounded-t-full text-center p-6 w-56 mx-8 -mb-20 shadow-lg">
              <img src="/logo/jal.png" alt="Jal Logo" className="h-32 w-32 mx-auto object-contain" />
              <h3 className="text-2xl font-bold mt-4">Jal</h3>
              <p className="text-md mt-3 leading-relaxed whitespace-pre-line">
                Water is sacred and<br />
                edified and so is<br />
                the tree that historically<br />
                represents the place<br />
                that was before.
              </p>
            </div>
          </div>

          {/* Akash */}
          <div className="relative h-[500px] bg-cover bg-center rounded-lg shadow-lg " style={{ backgroundImage: "url('/images/18.jpg')" }}>
            <div className="absolute sm:w-56  bottom-20 left-0 bg-[#e4f7b8] rounded-t-full text-center p-6 w-56 mx-8 -mb-20 shadow-lg">
              <img src="/logo/akash.png" alt="Akash Logo" className="h-32 w-32 mx-auto object-contain" />
              <h3 className="text-2xl font-bold mt-4">Akash</h3>
              <p className="text-sm mt-3 leading-relaxed whitespace-pre-line">
                Space is infinite and<br />
                boundless, holding<br />
                the energy and life force<br />
                that flows within<br />
                everything around us.
              </p>
            </div>
          </div>

          {/* Vayu */}
          <div className="relative h-[500px] bg-cover bg-center rounded-lg shadow-lg " style={{ backgroundImage: "url('/images/5.jpg')" }}>
            <div className="absolute  bottom-20 left-0 bg-[#e4f7b8] rounded-t-full text-center p-6 w-56 mx-8 -mb-20 shadow-lg">
              <img src="/logo/vayu.png" alt="Vayu Logo" className="h-32 w-32 mx-auto object-contain" />
              <h3 className="text-2xl font-bold mt-4">Vayu</h3>
              <p className="text-sm mt-3 leading-relaxed whitespace-pre-line">
                Air connects all forms<br />
                of life, carrying breath<br />
                and movement, shaping<br />
                every living being<br />
                and environment.
              </p>
            </div>
          </div>

          {/* Agni */}
          <div className="relative h-[500px] bg-cover bg-center rounded-lg shadow-lg " style={{ backgroundImage: "url('/images/6.jpg')" }}>
            <div className="absolute  bottom-20 left-0 bg-[#e4f7b8] rounded-t-full text-center p-6 w-56 mx-8 -mb-20 shadow-lg">
              <img src="/logo/agni.png" alt="Agni Logo" className="h-32 w-32 mx-auto object-contain" />
              <h3 className="text-2xl font-bold mt-4">Agni</h3>
              <p className="text-sm mt-3 leading-relaxed whitespace-pre-line">
                Fire transforms and<br />
                purifies, illuminating<br />
                our path and fueling<br />
                the strength and will<br />
                to evolve and grow.
              </p>
            </div>
          </div>

          {/* Prithvi */}
          <div className="relative h-[500px] bg-cover bg-center rounded-lg shadow-lg " style={{ backgroundImage: "url('/images/12.jpg')" }}>
            <div className="absolute  bottom-20 left-0 bg-[#e4f7b8] rounded-t-full text-center p-6 w-56 mx-8 -mb-20 shadow-lg">
              <img src="/logo/prithvi.png" alt="Prithvi Logo" className="h-32 w-32 mx-auto object-contain" />
              <h3 className="text-2xl font-bold mt-4">Prithvi</h3>
              <p className="text-sm mt-3 leading-relaxed whitespace-pre-line">
                Earth provides stability,<br />
                nourishment, and structure,<br />
                holding life together<br />
                through its abundance<br />
                and resilience.
              </p>
            </div>
          </div>
        </div>

      </section>


      <section id="stores" className="bg-gray-100 py-14 px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Stores & Brands
        </h2>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search brands..."
            className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto items-center">
          {stores.map(({ name, logo }) => (
            <div
              key={name}
              className=" p-6 rounded-lg shadow hover:shadow-xl hover:scale-105 transform transition duration-300 cursor-pointer "
              title={name}
              aria-label={name}
            >
              <img src={logo} alt={name} className=" object-cover" loading="lazy" />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="px-6 py-3 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition">
            Load More
          </button>
        </div>
      </section>

      <section id="quick-links" className="bg-white py-10 px-6 md:px-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Quick Links</h2>

        <div className="flex flex-col md:flex-row justify-center gap-6 max-w-lg mx-auto">
          <a
            href="#store-directory"
            className="flex items-center justify-center bg-yellow-100 hover:bg-yellow-200 transition px-6 py-4 rounded shadow text-lg font-medium"
          >
            Store Directory
          </a>

          <a
            href="#movie-bookings"
            className="flex items-center justify-center bg-yellow-100 hover:bg-yellow-200 transition px-6 py-4 rounded shadow text-lg font-medium"
          >
            Movie Bookings
          </a>

          <a
            href="#dining"
            className="flex items-center justify-center bg-yellow-100 hover:bg-yellow-200 transition px-6 py-4 rounded shadow text-lg font-medium"
          >
            Dining
          </a>
        </div>
      </section>



      {/* Location */}
      <section id="location" className="bg-gray-100 py-14 px-6 md:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Location</h2>
        <p className="mb-6 max-w-xl mx-auto">
          Conveniently located with easy access and plenty of parking.
        </p>
        <div className="mx-auto max-w-4xl h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Mall Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019234570557!2d-122.41941508468217!3d37.77492977975985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808b46a6d33f%3A0x69f054f67c7c618e!2sSan%20Francisco%20Mall!5e0!3m2!1sen!2sus!4v1694095500000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="container mx-auto py-14 px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Gallery
        </h2>

        <div className="relative flex items-center justify-center max-w-5xl mx-auto h-[400px] md:h-[500px] overflow-hidden">
          {/* Previous Image */}
          <motion.img
            key={prevIndex}
            src={galleryImages[prevIndex]}
            alt="Previous"
            initial={{ opacity: 0, x: -150, scale: 0.8 }}
            animate={{ opacity: 0.6, x: -200, scale: 0.85 }}
            exit={{ opacity: 0, x: -150 }}
            transition={{ duration: 0.4 }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-1/3 h-auto rounded-lg shadow-lg cursor-pointer z-10"
            onClick={() => setCurrentIndex(prevIndex)}
          />

          {/* Current Image */}
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={galleryImages[currentIndex]}
              alt="Current"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="w-2/3 h-full object-cover rounded-lg shadow-xl cursor-pointer z-20"
            />
          </AnimatePresence>

          {/* Next Image */}
          <motion.img
            key={nextIndex}
            src={galleryImages[nextIndex]}
            alt="Next"
            initial={{ opacity: 0, x: 150, scale: 0.8 }}
            animate={{ opacity: 0.6, x: 200, scale: 0.85 }}
            exit={{ opacity: 0, x: 150 }}
            transition={{ duration: 0.4 }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-1/3 h-auto rounded-lg shadow-lg cursor-pointer z-10"
            onClick={() => setCurrentIndex(nextIndex)}
          />
        </div>
      </section>


      {/* Contact CTA */}

      <div className="min-h-screen bg-contain bg-center"
        style={{ backgroundImage: "url('/logo/logo1.png')" }}>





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



        <section id="contact" className="bg-gray-100 text-gray-800 py-12 px-6 md:px-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Contact Us</h2>
          <form className="max-w-lg mx-auto space-y-6 bg-white p-8 rounded-lg shadow-md">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded font-semibold w-full transition"
            >
              Send Message
            </button>
          </form>
        </section>


      </div>
    </main>
  );
}



/** One visual slot (left / center / right) */
function ImageCard({ src, alt, position, onClick }) {
  const base =
    "absolute top-1/2 -translate-y-1/2 rounded-xl shadow-xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer";
  const imgBase = "w-full h-full object-cover";

  // position-specific transforms/sizing
  const map = {
    center:
      "left-1/2 -translate-x-1/2 w-[70%] md:w-[60%] h-[75%] z-30 hover:scale-[1.02]",
    left:
      "left-1/2 -translate-x-[125%] w-[40%] md:w-[38%] h-[60%] z-20 opacity-90 hover:scale-105",
    right:
      "left-1/2 translate-x-[25%] md:translate-x-[85%] w-[40%] md:w-[38%] h-[60%] z-20 opacity-90 hover:scale-105",
  };

  // tweak for small screens so side cards don’t go off-screen
  const smallScreenAdjust =
    position === "left"
      ? "sm:-translate-x-[115%]"
      : position === "right"
        ? "sm:translate-x-[70%]"
        : "";

  return (
    <div className={`${base} ${map[position]} ${smallScreenAdjust}`} onClick={onClick}>
      <img src={src} alt={alt} className={imgBase} />
    </div>
  );
}