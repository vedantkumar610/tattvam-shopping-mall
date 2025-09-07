import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gray-50 py-16 px-6"
    style={{ backgroundImage: "url('/public/logo/logo1.png')"}}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            Get in Touch with Us
          </h2>
          <p className="text-gray-600 mb-8">
            Have questions, suggestions, or feedback? Our team at the shopping
            complex is here to help. Whether it's about events, amenities, or
            stores, feel free to connect with us.
          </p>

          {/* Contact Details */}
          <div className="space-y-4">
            <p className="flex items-center gap-3 text-gray-700">
              <Phone className="w-5 h-5 text-blue-500" /> +91 99103 86678, +91 93000-04440
            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <Mail className="w-5 h-5 text-green-500" /> inquiry@tattvamvillage.com

            </p>
            <p className="flex items-center gap-3 text-gray-700">
              <MapPin className="w-5 h-5 text-red-500" /> 123 City Center,
              Downtown, Mumbai, India
            </p>
          </div>

          {/* Social Media */}
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white hover:bg-pink-600 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white hover:bg-sky-600 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white hover:bg-blue-900 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
