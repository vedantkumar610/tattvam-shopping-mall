import React, { useState } from 'react';

const floorData = [
  {
    id: 'floor1',
    name: 'Ground Floor',
    description: 'Shops, Food Court & Entertainment',
    image: '/1.jpg',
  },
  {
    id: 'floor2',
    name: 'First Floor',
    description: 'Fashion Brands & Electronics',
    image: '/2.jpg',
  },
  {
    id: 'floor3',
    name: 'Second Floor',
    description: 'Kids Zone & Leisure',
    image: '/3.jpg',
  },
];

export default function FloorPlans() {
  const [selectedFloor, setSelectedFloor] = useState(floorData[0]);

  return (
    <section id="floor-plans" className="container mx-auto p-10 md:p-20">
      <h2 className="text-4xl font-bold mb-8 text-center">Floor Plans</h2>
      <p className="max-w-3xl mx-auto mb-8 text-center text-lg leading-relaxed">
        Explore the detailed layout of each floor in MallName to navigate your shopping experience easily.
      </p>

      {/* Floor Selector */}
      <div className="flex justify-center space-x-6 mb-10">
        {floorData.map((floor) => (
          <button
            key={floor.id}
            onClick={() => setSelectedFloor(floor)}
            className={`px-5 py-2 rounded-md font-semibold transition 
              ${
                selectedFloor.id === floor.id
                  ? 'bg-yellow-500 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-yellow-300'
              }
            `}
          >
            {floor.name}
          </button>
        ))}
      </div>

      {/* Floor Plan Display */}
      <div className="max-w-4xl mx-auto shadow-lg rounded overflow-hidden border border-gray-300">
        <img
          src={selectedFloor.image}
          alt={`${selectedFloor.name} Floor Plan`}
          className="w-full h-auto object-contain"
          loading="lazy"
        />
        <div className="p-6 bg-yellow-50 text-gray-800 text-center font-medium">
          {selectedFloor.description}
        </div>
      </div>
    </section>
  );
}
