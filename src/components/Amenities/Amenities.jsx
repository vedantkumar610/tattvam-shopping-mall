import React from "react";
import {
  Car,
  Wifi,
  Coffee,
  ShoppingBag,
  Utensils,
  Film,
  Baby,
  Shield,
} from "lucide-react";
import Hero from "../Hero/Hero";

const amenities = [
  {
    icon: <Car className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-blue-500" />,
    title: "Spacious Parking",
    description: "Multi-level parking with 24/7 security and easy access.",
  },
  {
    icon: <Wifi className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-green-500" />,
    title: "Free Wi-Fi",
    description: "Enjoy complimentary high-speed internet across the complex.",
  },
  {
    icon: <Utensils className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-red-500" />,
    title: "Food Court",
    description: "Wide variety of cuisines and dining options for all tastes.",
  },
  {
    icon: <Film className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-purple-500" />,
    title: "Cinema",
    description: "State-of-the-art multiplex with the latest blockbusters.",
  },
  {
    icon: <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-pink-500" />,
    title: "Retail Stores",
    description: "Top fashion brands and lifestyle outlets under one roof.",
  },
  {
    icon: <Coffee className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-yellow-500" />,
    title: "Cafes & Lounges",
    description: "Perfect spots to relax and enjoy your favorite beverages.",
  },
  {
    icon: <Baby className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-orange-500" />,
    title: "Kids Play Area",
    description: "Safe and fun zone for children while you shop.",
  },
  {
    icon: <Shield className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-indigo-500" />,
    title: "24/7 Security",
    description: "Trained staff and CCTV surveillance for complete safety.",
  },
];

const Amenities = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Amenities Grid */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {amenities.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition transform hover:-translate-y-2 duration-300"
            >
              {item.icon}
              <h3 className="mt-4 text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base lg:text-lg text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Optional Footer */}
      <footer className="bg-gray-100 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Shopping Complex. All rights reserved.
      </footer>
    </div>
  );
};

export default Amenities;
