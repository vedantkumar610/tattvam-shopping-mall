import { useState, useRef } from "react";
import { ZoomIn, ZoomOut, RefreshCw } from "lucide-react";

const floors = [
  { id: "basement", label: "Basement", img: "/brochure/basement.jpg" },
  { id: "ground", label: "Ground Floor", img: "/brochure/ground.jpg" },
  { id: "floor1", label: "Floor 1", img: "/brochure/floor1.jpg" },
  { id: "floor2", label: "Floor 2", img: "/brochure/floor2.jpg" },
  { id: "floor3", label: "Floor 3", img: "/brochure/floor3.jpg" },
  { id: "floor4", label: "Floor 4", img: "/brochure/floor4.jpg" },
];

export default function FloorPlanViewer() {
  const [selectedFloor, setSelectedFloor] = useState(floors[0]);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const zoomIn = () => setZoom((z) => Math.min(z + 0.2, 3));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.2, 1));

  const resetView = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Touch support (mobile)
  const handleTouchStart = (e) => {
    setIsDragging(true);
    const touch = e.touches[0];
    dragStart.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    };
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setPosition({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y,
    });
  };

  const handleTouchEnd = () => setIsDragging(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h2 className="text-4xl font-bold mb-4 text-center">Floor Plans</h2>
      <p className="max-w-3xl mx-auto mb-8 text-center text-lg leading-relaxed">
        Explore the detailed layout of each floor in{" "}
        <span className="font-semibold">Tattvam Village</span> to navigate your shopping experience easily.
      </p>

      {/* Floor Switcher */}
      <div className="flex gap-3 flex-wrap mb-6">
        {floors.map((floor) => (
          <button
            key={floor.id}
            onClick={() => {
              setSelectedFloor(floor);
              resetView();
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${selectedFloor.id === floor.id
              ? "bg-green-600 text-white"
              : "bg-white shadow text-gray-700 hover:bg-gray-200"
              }`}
          >
            {floor.label}
          </button>
        ))}
      </div>

      {/* Floor Plan Viewer */}
      <div
        className="relative w-full max-w-4xl bg-white rounded-xl shadow-lg overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex justify-center items-center cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            transition: isDragging ? "none" : "transform 0.3s ease",
          }}
        >
          <img
            src={selectedFloor.img}
            alt={selectedFloor.label}
            className="select-none pointer-events-none"
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            onClick={zoomOut}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 shadow"
          >
            <ZoomOut className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={zoomIn}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 shadow"
          >
            <ZoomIn className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={resetView}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 shadow"
          >
            <RefreshCw className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* ✅ New Design Sutra Section */}
      <section className="mt-20 w-full relative bg-gradient-to-br from-[#A8D65B] via-white to-[#6BBF4F] py-16 px-6 rounded-2xl shadow-xl overflow-hidden">
        {/* Decorative Background */}

        <div className="relative grid md:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
          {/* Left Side - Text in a Glass Card */}
          <div className="backdrop-blur-sm bg-white/70 rounded-2xl shadow-md p-8">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Design Sutra</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Tattvam Village celebrates the natural beauty of its surroundings,
              anchored by sacred Peepal and Palm trees — revered symbols of
              prosperity and divinity in Indian mythology.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Honouring India’s rich heritage and deep connection with nature,
              the village’s design is inspired by the principles of Vaastu Shastra,
              fostering an energetic balance that promotes harmony and well-being.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <span className="font-semibold">The Significance of Every Entrance:</span>
              Each entryway to Tattvam Village is thoughtfully designed, holding unique
              symbolic meaning and purpose.
            </p>
          </div>

          {/* Right Side - Modern Compass Layout */}
          <div className="relative flex justify-center items-center min-h-[350px]">
            {/* Center Circle */}
            <div className="absolute w-28 h-28 bg-green-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg border-4 border-green-300">
              Tattvam
            </div>

            {/* North */}
            <div className="absolute -top-24 w-32 h-32 bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] transition rounded-full flex items-center justify-center shadow-md text-center p-4">
              <div>
                <p className="font-bold text-green-800">Tarang</p>
                <p className="text-xs text-gray-600">The North Door - Invites opportunities & ventures</p>
              </div>
            </div>

            {/* South */}
            <div className="absolute -bottom-24 w-32 h-32 bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] transition rounded-full flex items-center justify-center shadow-md text-center p-4">
              <div>
                <p className="font-bold text-green-800">Karna</p>
                <p className="text-xs text-gray-600">The South Door - Ignites passion & creativity</p>
              </div>
            </div>

            {/* East */}
            <div className="absolute right-0 w-32 h-32 bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] transition rounded-full flex items-center justify-center shadow-md text-center p-4">
              <div>
                <p className="font-bold text-green-800">Aditya</p>
                <p className="text-xs text-gray-600">The East Door - Radiates growth & clarity</p>
              </div>
            </div>

            {/* West */}
            <div className="absolute left-0 w-32 h-32 bg-gradient-to-br from-[#A8D65B] to-[#6BBF4F] transition rounded-full flex items-center justify-center shadow-md text-center p-4">
              <div>
                <p className="font-bold text-green-800">Varun</p>
                <p className="text-xs text-gray-600">The West Door - Inspires progress & achievements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
