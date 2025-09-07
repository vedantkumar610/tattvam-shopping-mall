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
        <span className="font-semibold">MallName</span> to navigate your shopping experience easily.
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
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedFloor.id === floor.id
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
    </div>
  );
}
