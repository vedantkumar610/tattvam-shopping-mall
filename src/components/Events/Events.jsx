import React from 'react';

const ongoingEvents = [
  { title: "Ongoing Sale", description: "Up to 50% off on selected fashion brands." },
  { title: "Seasonal Discount", description: "Flat 20% off on winter collection." },
];

const upcomingEvents = [
  { title: "Fashion Show", description: "Explore upcoming fashion trends live." },
  { title: "Live Concert", description: "Feel the rhythm with live performances." },
  { title: "Festival Celebration", description: "Join us for festive activities and offers." },
];

export default function Events() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-14 px-6 md:px-20">
      <h1 className="text-4xl font-bold text-center mb-12">Events & Offers</h1>

      {/* Ongoing Events Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Ongoing Sales & Discounts</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {ongoingEvents.map((event, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{event.title}</h3>
              <p>{event.description}</p>
              <button className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-semibold">
                RSVP / Register
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Upcoming Events</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{event.title}</h3>
              <p>{event.description}</p>
              <button className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded font-semibold">
                RSVP / Register
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
