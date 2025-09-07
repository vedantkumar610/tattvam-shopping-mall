import React from 'react';

const stores = [
  { name: 'Brand A', logo: '/brands/brandA.png' },
  { name: 'Brand B', logo: '/brands/brandB.png' },
  { name: 'Brand C', logo: '/brands/brandC.png' },
  { name: 'Brand D', logo: '/brands/brandD.png' },
];

const amenities = [
  { icon: '🅿️', title: 'Ample Parking' },
  { icon: '☕', title: 'Cafes & Restaurants' },
  { icon: '🎥', title: 'Multiplex Cinema' },
  { icon: '🛍️', title: 'Wide Range Stores' },
];

const galleryImages = [
  '/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg', '/5.jpg', '/6.jpg', '/7.jpg', '/8.jpg', '/9.jpg', '/10.jpg',
  '/11.jpg', '/12.jpg', '/13.jpg', '/14.jpg', '/15.jpg', '/16.jpg', '/17.jpg', '/18.jpg', '/19.jpg', '/20.jpg', '/21.jpg'
];

export default function Home() {
  return (
    <main className="font-sans text-gray-800">
      
      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/hero-banner.jpg')" }}
      >
        <div className="bg-black bg-opacity-50 p-10 rounded max-w-2xl text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Welcome to MallName</h1>
          <p className="mb-8 text-lg opacity-90">Your ultimate destination for shopping, dining, and entertainment</p>
          <a
            href="#stores"
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded uppercase font-semibold transition"
          >
            Explore Stores
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto p-10 md:p-20">
        <h2 className="text-4xl font-bold mb-6 text-center">About Our Mall</h2>
        <p className="max-w-4xl mx-auto text-center text-lg leading-relaxed">
          MallName is the perfect blend of shopping, dining and entertainment under one roof. Located
          in the heart of the city, our mall offers premium brands, cozy cafés, a vibrant atmosphere,
          and top-notch amenities to enhance your shopping experience.
        </p>
      </section>

      {/* Stores & Brands */}
      <section
        id="stores"
        className="bg-gray-100 py-14 px-6 md:px-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Stores & Brands
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto items-center">
          {stores.map(({ name, logo }) => (
            <div
              key={name}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer flex items-center justify-center"
              title={name}
            >
              <img src={logo} alt={name} className="max-h-16 object-contain" />
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="container mx-auto py-14 px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Amenities & Facilities</h2>
        <div className="flex flex-wrap justify-center gap-10 max-w-4xl mx-auto">
          {amenities.map(({ icon, title }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center bg-yellow-50 p-6 rounded-lg shadow w-40 sm:w-44"
            >
              <div className="text-6xl mb-4">{icon}</div>
              <h3 className="font-semibold text-lg">{title}</h3>
            </div>
          ))}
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
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto rounded">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="overflow-hidden rounded-lg shadow-lg cursor-pointer hover:scale-105 transform transition">
              <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contactCTA" className="bg-yellow-500 text-white py-14 text-center px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          Have any questions or want to know more? Reach out to us today!
        </p>
        <a href="#contact" className="bg-white text-yellow-500 font-semibold px-8 py-3 rounded shadow hover:bg-gray-100 transition">
          Contact Us
        </a>
      </section>
    </main>
  );
}
