import React, { useState, useRef } from "react";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Save,
  X,
  BookText,
  ChevronLeft,
  ChevronRight, // ADDED for carousel navigation
} from "lucide-react";

// Updated Mock data with descriptive Unsplash Source URLs for realistic testing
const mockImages = [
  {
    id: 1,
    url: "https://source.unsplash.com/600x800/?meter,reading,digital",
    thumb: "https://source.unsplash.com/80x80/?meter,reading,digital",
  },
  {
    id: 2,
    url: "https://source.unsplash.com/800x600/?gauge,close-up,dial",
    thumb: "https://source.unsplash.com/80x80/?gauge,close-up,dial",
  },
  {
    id: 3,
    url: "https://source.unsplash.com/600x600/?numbers,electricity,device",
    thumb: "https://source.unsplash.com/80x80/?numbers,electricity,device",
  },
  {
    id: 4,
    url: "https://source.unsplash.com/800x800/?water,meter,pipe",
    thumb: "https://source.unsplash.com/80x80/?water,meter,pipe",
  },
  {
    id: 5,
    url: "https://source.unsplash.com/600x700/?utilities,box,manual",
    thumb: "https://source.unsplash.com/80x80/?utilities,box,manual",
  },
  {
    id: 6,
    url: "https://source.unsplash.com/700x500/?device,panel",
    thumb: "https://source.unsplash.com/80x80/?device,panel",
  },
  {
    id: 7,
    url: "https://source.unsplash.com/500x700/?installation,electrician",
    thumb: "https://source.unsplash.com/80x80/?installation,electrician",
  },
];

const ReadingPage = () => {
  // State for Image Viewer
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1.0);

  // Ref for the thumbnail carousel container
  const carouselRef = useRef(null);

  // Form State (Mock)
  const [readingData, setReadingData] = useState({
    readingValue: "",
    date: new Date().toISOString().substring(0, 10),
    status: "Valid",
    notes: "",
  });

  const currentImage = mockImages[activeIndex];

  // Image Controls Logic
  const handleZoomIn = () => setZoom((z) => Math.min(2.0, z + 0.2));
  const handleZoomOut = () => setZoom((z) => Math.max(0.6, z - 0.2));
  const handleRotate = () => setRotation((r) => (r + 90) % 360);

  // Thumbnail Carousel Scrolling Logic
  const scrollThumbnails = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 100; // Scroll by a fixed amount (approx one thumbnail width)
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Form Handlers
  const handleFormChange = (e) => {
    setReadingData({ ...readingData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(
      "Saving Reading Data:",
      readingData,
      "for Image:",
      currentImage.id
    );
    // Add form submission logic (e.g., API call) here
  };

  return (
    <div className="p-4 sm:p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 flex items-center">
        <BookText size={28} className="mr-3 text-indigo-600" /> Meter Reading
        Entry
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* -------------------- LEFT SIDE: IMAGE VIEWER (3/5 columns) -------------------- */}
        <div className="lg:col-span-3 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
          {/* Image Controls */}
          <div className="flex justify-center space-x-4 mb-4 p-2 bg-gray-100 rounded-lg">
            <button
              onClick={handleRotate}
              className="p-2 rounded-full text-indigo-600 hover:bg-indigo-100 transition"
              title="Rotate 90 degrees"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-2 rounded-full text-indigo-600 hover:bg-indigo-100 transition"
              title="Zoom In"
            >
              <ZoomIn size={20} />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-2 rounded-full text-indigo-600 hover:bg-indigo-100 transition"
              title="Zoom Out"
            >
              <ZoomOut size={20} />
            </button>
          </div>

          {/* Main Image Display */}
          <div className="bg-gray-200 overflow-hidden flex items-center justify-center mb-4 border border-gray-300 rounded-lg h-[400px] lg:h-[600px]">
            <img
              src={currentImage.url}
              alt={`Reading ${currentImage.id}`}
              className="object-contain max-w-full max-h-full transition-all duration-300"
              style={{
                transform: `rotate(${rotation}deg) scale(${zoom})`,
                width: "auto",
                height: "auto",
              }}
            />
          </div>

          {/* Thumbnail Slider with Navigation Arrows */}
          <div className="flex items-center justify-center pt-2">
            {/* Left Arrow */}
            <button
              onClick={() => scrollThumbnails("left")}
              className="p-2 text-gray-700 hover:text-indigo-600 transition"
              title="Scroll Left"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Thumbnail List Container */}
            <div
              ref={carouselRef}
              className="flex space-x-3 overflow-x-hidden p-2"
              style={{ scrollbarWidth: "none" }} // Hide scrollbar for a cleaner look
            >
              {mockImages.map((image, index) => (
                <div
                  key={image.id}
                  className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg cursor-pointer transition-colors duration-200 ${
                    index === activeIndex
                      ? "border-indigo-500 ring-4 ring-indigo-200"
                      : "border-gray-300 hover:border-indigo-400"
                  }`}
                  onClick={() => {
                    setActiveIndex(index);
                    setRotation(0);
                    setZoom(1.0);
                  }}
                >
                  <img
                    src={image.thumb}
                    alt={`Thumbnail ${image.id}`}
                    className="w-full h-full object-cover rounded-md"
                  />
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => scrollThumbnails("right")}
              className="p-2 text-gray-700 hover:text-indigo-600 transition"
              title="Scroll Right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* -------------------- RIGHT SIDE: FORM (2/5 columns) -------------------- */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit lg:sticky lg:top-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-3">
            Enter Reading Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Meter Reading Value */}
            <div>
              <label
                htmlFor="readingValue"
                className="block text-sm font-medium text-gray-700"
              >
                Meter Reading Value (kWh)
              </label>
              <input
                type="number"
                id="readingValue"
                name="readingValue"
                value={readingData.readingValue}
                onChange={handleFormChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
              />
            </div>

            {/* Reading Date */}
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700"
              >
                Reading Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={readingData.date}
                onChange={handleFormChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
              />
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-gray-700"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={readingData.status}
                onChange={handleFormChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
              >
                <option>Valid</option>
                <option>Invalid</option>
                <option>Rejected</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label
                htmlFor="notes"
                className="block text-sm font-medium text-gray-700"
              >
                Notes (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                value={readingData.notes}
                onChange={handleFormChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2"
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                className="flex items-center justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition"
                onClick={() =>
                  setReadingData({
                    readingValue: "",
                    date: new Date().toISOString().substring(0, 10),
                    status: "Valid",
                    notes: "",
                  })
                }
              >
                <X size={20} className="mr-2" /> Reset
              </button>
              <button
                type="submit"
                className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
              >
                <Save size={20} className="mr-2" /> Save Reading
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReadingPage;
