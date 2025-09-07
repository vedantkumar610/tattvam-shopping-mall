// SustainableLandmark.jsx
import { FaLeaf, FaSolarPanel, FaWindowMaximize, FaThermometerHalf, FaSun, FaSeedling, FaTree, FaTint, FaLightbulb, FaChargingStation, FaUniversalAccess, FaFan, FaWater, FaRecycle } from "react-icons/fa";

const initiatives = [
  {
    icon: <FaLeaf className="text-green-600 text-3xl" />,
    title: "Passive Cooling",
    desc: "Our spaces utilize natural ventilation techniques, such as greenery, wind flow channels, fountains, and open-air architecture to regulate temperature and reduce energy consumption."
  },
  {
    icon: <FaSolarPanel className="text-yellow-600 text-3xl" />,
    title: "Solar Panels",
    desc: "Installation of photovoltaic panels contributes to the mall's overall energy efficiency and sustainability."
  },
  {
    icon: <FaWindowMaximize className="text-blue-600 text-3xl" />,
    title: "Energy-Efficient Windows",
    desc: "Insulation materials reduce energy consumption for heating and cooling."
  },
  {
    icon: <FaThermometerHalf className="text-red-500 text-3xl" />,
    title: "High-Performance Insulation",
    desc: "Double glazed windows minimize heat loss and gain."
  },
  {
    icon: <FaSun className="text-orange-500 text-3xl" />,
    title: "Shading & Sun Control",
    desc: "Louvers, pergolas, and vertical fins minimize heat absorption and reduce artificial cooling needs."
  },
  {
    icon: <FaSeedling className="text-green-700 text-3xl" />,
    title: "Green Roofing & Vertical Gardens",
    desc: "Vegetated roofs and vertical gardens provide insulation, reduce heat island effect, and improve air quality."
  },
  {
    icon: <FaTree className="text-emerald-600 text-3xl" />,
    title: "Green Zones",
    desc: "Designated green zones allow visitors to unwind, take a breather, and reconnect with nature."
  },
  {
    icon: <FaLeaf className="text-lime-600 text-3xl" />,
    title: "Indigenous Flora",
    desc: "Local flora reduces temperature, improves air quality, and fosters biodiversity."
  },
  {
    icon: <FaTint className="text-cyan-600 text-3xl" />,
    title: "Rainwater Harvesting",
    desc: "Rainwater harvesting conserves water, recharges groundwater, and ensures sustainable supply."
  },
  {
    icon: <FaLightbulb className="text-yellow-500 text-3xl" />,
    title: "Efficient Lighting",
    desc: "Natural light through skylights and large windows reduces the need for artificial lighting."
  },
  {
    icon: <FaChargingStation className="text-green-500 text-3xl" />,
    title: "E-Vehicle Parking",
    desc: "Dedicated EV parking promotes eco-friendly transportation options."
  },
  {
    icon: <FaUniversalAccess className="text-purple-600 text-3xl" />,
    title: "Inclusivity",
    desc: "Access ramps, wide doorways, and elevators ensure ease for differently-abled visitors."
  },
  {
    icon: <FaFan className="text-sky-500 text-3xl" />,
    title: "Naturally Ventilated Basement",
    desc: "Smart airflow design maintains natural cooling and reduces energy demand."
  },
  {
    icon: <FaWater className="text-blue-700 text-3xl" />,
    title: "Water Treatment",
    desc: "On-site water treatment reduces reliance on municipal supply and supports sustainability."
  },
  {
    icon: <FaRecycle className="text-green-500 text-3xl" />,
    title: "Waste Segregation",
    desc: "Proper segregation ensures recycling, minimizes landfill waste, and promotes eco-friendly practices."
  },
];

export default function About() {
  return (
    <>
        <section className="py-16 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-6">A Sustainable Landmark</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center mb-12">
          At Tattvam Village, our journey to sustainability integrates eco-friendly initiatives that blend
          modern innovation with natural harmony, ensuring a greener and healthier future.
        </p>

        {/* Responsive Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
