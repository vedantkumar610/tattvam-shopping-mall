import React from 'react'
import { useState , useEffect} from 'react';
export default function Hero() {
     const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

      const bannerImages = ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg', '/images/4.jpg', '/images/5.jpg'];
        useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [bannerImages.length]);
  return (
    <div>
       <section
  id="hero"

  className=" sm:h-[250px] bg-center bg-cover flex justify-center items-center text-white text-center px-5 transition-all duration-700 ease-in-out"
  style={{ backgroundImage: `url(${bannerImages[currentBannerIndex]})`, height: '700px' }}

>
  <div className=" bg-opacity-50 p-10 rounded max-w-2xl">
    <h1 className="text-5xl font-bold mb-4">Welcome to Tattvam Village</h1>
    <p className="mb-8 text-lg opacity-90">
      Your ultimate destination for shopping, dining, and entertainment
    </p>
    <a
      href="#stores"
      className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded uppercase font-semibold transition"
    >
      Explore Stores
    </a>
  </div>
</section>
    </div>
  )
}
