import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import roomsBanner from "../assets/images/homebann.png";

// Room Images (10 different room images)
import room1 from "../assets/rooms/room1.png";
import room2 from "../assets/rooms/room2.png";
import room3 from "../assets/rooms/room3.png";
import room4 from "../assets/rooms/room4.png";
import room5 from "../assets/rooms/room5.png";
import room6 from "../assets/rooms/room6.png";
import room7 from "../assets/rooms/room7.png";
import room8 from "../assets/rooms/room8.png";
import room9 from "../assets/rooms/room9.png";
import room10 from "../assets/rooms/room10.png";
import LoginPrompt from "../components/LoginPrompt";

const Room = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedBHK, setSelectedBHK] = useState("all");
  const [selectedTenant, setSelectedTenant] = useState("all");
  const [priceRange, setPriceRange] = useState([5000, 30000]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactRoom, setContactRoom] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  // Check mobile view on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsFilterOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Chennai Main Areas for Bachelors and Families
  const chennaiAreas = [
    "Velachery", "T. Nagar", "Adyar", "Anna Nagar", 
    "KK Nagar", "Nungambakkam", "Mylapore", "Guindy",
    "Porur", "Tambaram", "Perungudi", "Thoraipakkam"
  ];

  // Sample room data - 10 rooms with 1BHK, 2BHK, 3BHK for bachelors and families
  const roomsData = [
    // 1BHK Apartments
    {
      id: 1,
      title: "1BHK for Bachelor near Metro",
      area: "Velachery",
      location: "Vijaya Nagar, Near Velachery Metro Station",
      type: "1BHK",
      bhk: "1BHK",
      rent: 8500,
      deposit: 17000,
      bedrooms: 1,
      bathrooms: 1,
      furnishing: "Full",
      availableFrom: "Immediate",
      preferredTenant: "Bachelor",
      tenantType: "bachelor",
      description: "Perfect 1BHK for bachelors. Close to Metro station and IT companies. Fully furnished with modern amenities.",
      amenities: ["WiFi", "AC", "Bed", "Wardrobe", "Geyser", "Parking", "TV"],
      images: [room1, room1, room1],
      ownerName: "Kumar",
      ownerPhone: "9876543210",
      ownerEmail: "kumar@email.com",
      verified: true,
      postedDate: "2026-02-15",
      parking: true,
    },
    {
      id: 2,
      title: "1BHK Family Apartment",
      area: "T. Nagar",
      location: "Near Pondy Bazaar, T. Nagar",
      type: "1BHK",
      bhk: "1BHK",
      rent: 9500,
      deposit: 19000,
      bedrooms: 1,
      bathrooms: 1,
      furnishing: "Full",
      availableFrom: "01 Mar 2026",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Spacious 1BHK suitable for small family. Close to schools, hospitals and shopping areas.",
      amenities: ["WiFi", "AC", "Fridge", "Bed", "Washing Machine", "Geyser", "Parking"],
      images: [room2, room2, room2],
      ownerName: "Rajesh",
      ownerPhone: "9876543211",
      ownerEmail: "rajesh@email.com",
      verified: true,
      postedDate: "2026-02-14",
      parking: true,
    },
    {
      id: 3,
      title: "1BHK Bachelor Pad",
      area: "Adyar",
      location: "Gandhi Nagar, Adyar",
      type: "1BHK",
      bhk: "1BHK",
      rent: 9000,
      deposit: 18000,
      bedrooms: 1,
      bathrooms: 1,
      furnishing: "Semi",
      availableFrom: "15 Mar 2026",
      preferredTenant: "Bachelor",
      tenantType: "bachelor",
      description: "Cool bachelor pad near Adyar signal. Close to beach and restaurants. Perfect for working professionals.",
      amenities: ["WiFi", "AC", "Bed", "Almirah", "Geyser", "Parking"],
      images: [room3, room3, room3],
      ownerName: "Lakshmi",
      ownerPhone: "9876543212",
      ownerEmail: "lakshmi@email.com",
      verified: true,
      postedDate: "2026-02-13",
      parking: true,
    },

    // 2BHK Apartments
    {
      id: 4,
      title: "2BHK for Family with Kids",
      area: "Anna Nagar",
      location: "Anna Nagar East, near Roundtana",
      type: "2BHK",
      bhk: "2BHK",
      rent: 18000,
      deposit: 36000,
      bedrooms: 2,
      bathrooms: 2,
      furnishing: "Full",
      availableFrom: "Immediate",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Spacious 2BHK in prime location. Safe for children, near good schools and parks.",
      amenities: ["WiFi", "AC", "Fridge", "TV", "Washing Machine", "Geyser", "Parking", "Lift", "Security"],
      images: [room4, room4, room4],
      ownerName: "Venkat",
      ownerPhone: "9876543213",
      ownerEmail: "venkat@email.com",
      verified: true,
      postedDate: "2026-02-12",
      parking: true,
    },
    {
      id: 5,
      title: "2BHK for Bachelors (Sharing)",
      area: "KK Nagar",
      location: "KK Nagar, near Metro Station",
      type: "2BHK",
      bhk: "2BHK",
      rent: 16000,
      deposit: 32000,
      bedrooms: 2,
      bathrooms: 2,
      furnishing: "Full",
      availableFrom: "20 Mar 2026",
      preferredTenant: "Bachelor",
      tenantType: "bachelor",
      description: "Perfect for 2-3 bachelors sharing. Near metro and bus stop. Modern amenities.",
      amenities: ["WiFi", "AC", "Bed", "Almirah", "Geyser", "Parking", "TV"],
      images: [room5, room5, room5],
      ownerName: "Selvi",
      ownerPhone: "9876543214",
      ownerEmail: "selvi@email.com",
      verified: true,
      postedDate: "2026-02-11",
      parking: true,
    },
    {
      id: 6,
      title: "2BHK Family Apartment",
      area: "Nungambakkam",
      location: "Near Nungambakkam Railway Station",
      type: "2BHK",
      bhk: "2BHK",
      rent: 22000,
      deposit: 44000,
      bedrooms: 2,
      bathrooms: 2,
      furnishing: "Full",
      availableFrom: "01 Apr 2026",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Premium 2BHK in upscale area. Close to international schools and hospitals.",
      amenities: ["WiFi", "AC", "Fridge", "TV", "Washing Machine", "Gym", "Parking", "Lift", "Security"],
      images: [room6, room6, room6],
      ownerName: "Murali",
      ownerPhone: "9876543215",
      ownerEmail: "murali@email.com",
      verified: true,
      postedDate: "2026-02-10",
      parking: true,
    },

    // 3BHK Apartments
    {
      id: 7,
      title: "3BHK Luxury for Family",
      area: "Mylapore",
      location: "Near Mylapore Tank",
      type: "3BHK",
      bhk: "3BHK",
      rent: 35000,
      deposit: 70000,
      bedrooms: 3,
      bathrooms: 3,
      furnishing: "Full",
      availableFrom: "01 Mar 2026",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Spacious 3BHK with traditional touch. Close to temples, schools and beach.",
      amenities: ["WiFi", "AC", "Fridge", "TV", "Washing Machine", "Gym", "Parking", "Lift", "Security", "Balcony"],
      images: [room7, room7, room7],
      ownerName: "Radha",
      ownerPhone: "9876543216",
      ownerEmail: "radha@email.com",
      verified: true,
      postedDate: "2026-02-09",
      parking: true,
    },
    {
      id: 8,
      title: "3BHK for Big Family",
      area: "Guindy",
      location: "Near Guindy Race Course",
      type: "3BHK",
      bhk: "3BHK",
      rent: 28000,
      deposit: 56000,
      bedrooms: 3,
      bathrooms: 2,
      furnishing: "Semi",
      availableFrom: "15 Mar 2026",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Affordable 3BHK for joint family. Close to parks and shopping malls.",
      amenities: ["WiFi", "AC", "Fridge", "TV", "Geyser", "Parking", "Security"],
      images: [room8, room8, room8],
      ownerName: "Anand",
      ownerPhone: "9876543217",
      ownerEmail: "anand@email.com",
      verified: false,
      postedDate: "2026-02-08",
      parking: true,
    },
    {
      id: 9,
      title: "3BHK Bachelors Sharing",
      area: "Porur",
      location: "Near Ramachandra Hospital",
      type: "3BHK",
      bhk: "3BHK",
      rent: 24000,
      deposit: 48000,
      bedrooms: 3,
      bathrooms: 3,
      furnishing: "Full",
      availableFrom: "Immediate",
      preferredTenant: "Bachelor",
      tenantType: "bachelor",
      description: "Perfect for 3-4 bachelors working in IT. Near OMR and many IT companies.",
      amenities: ["WiFi", "AC", "Bed", "Almirah", "Geyser", "Parking", "TV", "Fridge"],
      images: [room9, room9, room9],
      ownerName: "Suresh",
      ownerPhone: "9876543218",
      ownerEmail: "suresh@email.com",
      verified: true,
      postedDate: "2026-02-07",
      parking: true,
    },
    {
      id: 10,
      title: "3BHK Luxury with Terrace",
      area: "Tambaram",
      location: "Near Tambaram Railway Station",
      type: "3BHK",
      bhk: "3BHK",
      rent: 32000,
      deposit: 64000,
      bedrooms: 3,
      bathrooms: 3,
      furnishing: "Full",
      availableFrom: "01 Apr 2026",
      preferredTenant: "Family",
      tenantType: "family",
      description: "Spacious 3BHK with large terrace. Perfect for families who love outdoor space.",
      amenities: ["WiFi", "AC", "Fridge", "TV", "Washing Machine", "Gym", "Parking", "Lift", "Terrace"],
      images: [room10, room10, room10],
      ownerName: "Priya",
      ownerPhone: "9876543219",
      ownerEmail: "priya@email.com",
      verified: true,
      postedDate: "2026-02-06",
      parking: true,
    },
  ];

  // Filter rooms based on selections
  const filteredRooms = roomsData.filter(room => {
    if (selectedArea !== "all" && room.area !== selectedArea) return false;
    if (selectedBHK !== "all" && room.bhk !== selectedBHK) return false;
    if (selectedTenant !== "all" && room.tenantType !== selectedTenant) return false;
    if (room.rent < priceRange[0] || room.rent > priceRange[1]) return false;
    return true;
  });

  // Sort rooms
  const sortedRooms = [...filteredRooms].sort((a, b) => {
    if (sortBy === "price-low") return a.rent - b.rent;
    if (sortBy === "price-high") return b.rent - a.rent;
    return new Date(b.postedDate) - new Date(a.postedDate);
  });

  // Get unique values for filters
  const bhkTypes = ["all", "1BHK", "2BHK", "3BHK"];

  // Handle contact owner
  const handleContact = (room) => {
    setContactRoom(room);
    setShowContactModal(true);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedBHK("all");
    setSelectedTenant("all");
    setPriceRange([5000, 30000]);
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden">
        <img
          src={roomsBanner}
          alt="Rooms in Chennai"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-2 sm:mb-4">
                <span className="text-yellow-300">1BHK, 2BHK, 3BHK</span>
                <br className="block sm:hidden" /> Apartments
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-4 sm:mb-6">
                For Bachelors & Families in Chennai's Main Areas
              </p>
              <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm flex-wrap">
                <span className="text-blue-200">Home</span>
                <span className="text-blue-200">›</span>
                <span className="text-blue-200">Survival Guide</span>
                <span className="text-blue-200">›</span>
                <span className="text-white font-semibold">Rooms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          {/* Mobile Filter Toggle */}
          {isMobile && (
            <div className="sticky top-0 z-30 bg-white shadow-md rounded-lg p-3 mb-2">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-between bg-blue-600 text-white px-4 py-3 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <span>🔍</span>
                  <span className="font-semibold">Filter Apartments</span>
                </span>
                <span className="text-xl">{isFilterOpen ? '−' : '+'}</span>
              </button>
              
              {/* Active Filters Summary - Mobile */}
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedArea !== "all" && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                    {selectedArea}
                    <button onClick={() => setSelectedArea("all")} className="ml-1">×</button>
                  </span>
                )}
                {selectedBHK !== "all" && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                    {selectedBHK}
                    <button onClick={() => setSelectedBHK("all")} className="ml-1">×</button>
                  </span>
                )}
                {selectedTenant !== "all" && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                    {selectedTenant === "bachelor" ? "Bachelor" : "Family"}
                    <button onClick={() => setSelectedTenant("all")} className="ml-1">×</button>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Sidebar - Filters - Mobile Responsive */}
          <div className={`
            ${isMobile ? 'fixed inset-0 z-50 bg-black/50 transition-opacity duration-300' : 'lg:w-80 flex-shrink-0'}
            ${isMobile && !isFilterOpen ? 'hidden' : ''}
          `}>
            <div className={`
              bg-white rounded-2xl shadow-xl
              ${isMobile ? 'absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto rounded-b-none rounded-t-2xl p-5' : 'sticky top-24 p-6'}
            `}>
              {/* Mobile Header */}
              {isMobile && (
                <div className="flex justify-between items-center mb-4 pb-3 border-b">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span>🔍</span> Filter Apartments
                  </h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Desktop Header */}
              {!isMobile && (
                <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                  <span>🔍</span> Filter Apartments
                </h2>
              )}

              {/* Filter Content */}
              <div className="space-y-5">
                {/* Area Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                    Area
                  </label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                  >
                    <option value="all">All Areas</option>
                    {chennaiAreas.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                {/* BHK Type Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                    Apartment Type
                  </label>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                    {bhkTypes.map(type => (
                      <button
                        key={type}
                        onClick={() => setSelectedBHK(type === "all" ? "all" : type)}
                        className={`px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                          selectedBHK === type
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {type === "all" ? "All" : type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tenant Type Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                    Suitable For
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      onClick={() => setSelectedTenant("all")}
                      className={`px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedTenant === "all"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedTenant("bachelor")}
                      className={`px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedTenant === "bachelor"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      👤 Bachelor
                    </button>
                    <button
                      onClick={() => setSelectedTenant("family")}
                      className={`px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedTenant === "family"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      👨‍👩‍👧‍👦 Family
                    </button>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                    Monthly Rent: {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                  </label>
                  <div className="flex flex-col gap-2">
                    <input
                      type="range"
                      min="5000"
                      max="50000"
                      step="1000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="5000"
                      max="50000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={resetFilters}
                    className="flex-1 px-3 py-2.5 sm:py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
                  >
                    Reset
                  </button>
                  {isMobile && (
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="flex-1 px-3 py-2.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                    >
                      Apply Filters
                    </button>
                  )}
                </div>

                {/* Results Count - Mobile */}
                {isMobile && (
                  <div className="text-center text-sm text-gray-600 pt-2 border-t">
                    Found {filteredRooms.length} apartments
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content - Room Listings */}
          <div className="flex-1">
            {/* Sort Bar - Mobile Optimized */}
            <div className="bg-white rounded-xl shadow-md p-3 sm:p-4 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="text-sm sm:text-base text-gray-700">
                  <span className="font-semibold">{filteredRooms.length}</span> apartments available
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2 sm:px-3 py-1.5 sm:py-1 border border-gray-300 rounded-lg focus:outline-none text-xs sm:text-sm"
                  >
                    <option value="latest">Latest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Room Grid - Responsive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
              {sortedRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
                >
                  {/* Room Image */}
                  <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                    <img
                      src={room.images[0]}
                      alt={room.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      loading="lazy"
                    />
                    {room.verified && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1">
                        <span>✓</span> Verified
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                      {room.bhk}
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-3 sm:p-4 lg:p-5">
                    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-800 mb-1.5 sm:mb-2 line-clamp-1">
                      {room.title}
                    </h3>
                    
                    <div className="flex items-center gap-1 text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3">
                      <span>📍</span>
                      <span className="truncate">{room.area}</span>
                    </div>

                    {/* Price and Details */}
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div>
                        <span className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">
                          {formatCurrency(room.rent)}
                        </span>
                        <span className="text-[10px] sm:text-xs text-gray-500">/mo</span>
                      </div>
                      <div className="text-[10px] sm:text-xs text-gray-600">
                        Dep: {formatCurrency(room.deposit)}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-3 lg:mb-4">
                      <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-50 text-blue-600 text-[10px] sm:text-xs rounded-full">
                        {room.bhk}
                      </span>
                      <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-50 text-blue-600 text-[10px] sm:text-xs rounded-full">
                        {room.furnishing}
                      </span>
                      <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-full ${
                        room.tenantType === "bachelor" 
                          ? "bg-purple-50 text-purple-600" 
                          : "bg-green-50 text-green-600"
                      }`}>
                        {room.preferredTenant}
                      </span>
                    </div>

                    {/* Amenities Preview - Hide on very small screens */}
                    <div className="hidden sm:flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                      {room.amenities.slice(0, 3).map((item, index) => (
                        <span key={index} className="text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                          {item}
                        </span>
                      ))}
                      {room.amenities.length > 3 && (
                        <span className="text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                          +{room.amenities.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1.5 sm:gap-2">
                      <button
                        onClick={() => setSelectedRoom(room)}
                        className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleContact(room)}
                        className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredRooms.length === 0 && (
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md p-6 sm:p-8 lg:p-12 text-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">🏠</div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-1 sm:mb-2">No Apartments Found</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">Try adjusting your filters</p>
                <button
                  onClick={resetFilters}
                  className="px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs sm:text-sm"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Room Details Modal - Mobile Optimized */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-5 lg:p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-3 sm:mb-4 sticky top-0 bg-white py-2 border-b">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Apartment Details</h2>
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
                >
                  ✕
                </button>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                {selectedRoom.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Room ${index + 1}`}
                    className="w-full h-16 sm:h-20 md:h-24 lg:h-32 object-cover rounded-lg"
                    loading="lazy"
                  />
                ))}
              </div>

              {/* Room Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                <div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3">{selectedRoom.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">{selectedRoom.description}</p>
                  
                  <div className="space-y-1.5 sm:space-y-2">
                    <DetailRow label="📍 Location" value={selectedRoom.location} />
                    <DetailRow label="💰 Rent" value={`${formatCurrency(selectedRoom.rent)}/month`} highlight />
                    <DetailRow label="💵 Deposit" value={formatCurrency(selectedRoom.deposit)} />
                    <DetailRow label="🏠 Type" value={selectedRoom.bhk} />
                    <DetailRow label="🛏️ Bedrooms" value={selectedRoom.bedrooms} />
                    <DetailRow label="🚽 Bathrooms" value={selectedRoom.bathrooms} />
                    <DetailRow label="🪑 Furnishing" value={selectedRoom.furnishing} />
                    <DetailRow label="📅 Available" value={selectedRoom.availableFrom} />
                    <DetailRow 
                      label="👥 Suitable for" 
                      value={
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          selectedRoom.tenantType === "bachelor" 
                            ? "bg-purple-100 text-purple-600" 
                            : "bg-green-100 text-green-600"
                        }`}>
                          {selectedRoom.preferredTenant}
                        </span>
                      } 
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    {selectedRoom.amenities.map((item, index) => (
                      <div key={index} className="flex items-center gap-1.5 text-xs sm:text-sm">
                        <span className="text-green-500">✓</span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Contact Section */}
                  <div className="mt-4 sm:mt-5 lg:mt-6 p-3 sm:p-4 bg-blue-50 rounded-xl">
                    <h4 className="font-bold mb-2 sm:mb-3 text-sm sm:text-base">Contact Owner</h4>
                    <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <span>👤</span>
                        <span>{selectedRoom.ownerName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📞</span>
                        <span className="font-bold">{selectedRoom.ownerPhone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📧</span>
                        <span className="truncate">{selectedRoom.ownerEmail}</span>
                      </div>
                    </div>
                    <a
                      href={`tel:${selectedRoom.ownerPhone}`}
                      className="block w-full mt-3 sm:mt-4 px-4 py-2.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center text-sm sm:text-base"
                    >
                      Call Now
                    </a>
                  </div>

                  {/* Posted Date */}
                  <div className="mt-3 sm:mt-4 text-xs text-gray-500">
                    Posted on: {selectedRoom.postedDate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactRoom && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full p-4 sm:p-5 lg:p-6">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold">Contact Owner</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="text-center mb-4 sm:mb-5 lg:mb-6">
              <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-3 lg:mb-4">🏠</div>
              <h4 className="font-bold text-sm sm:text-base lg:text-lg mb-1">{contactRoom.title}</h4>
              <p className="text-xs sm:text-sm text-gray-600">{contactRoom.area} - {contactRoom.bhk}</p>
            </div>

            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-5 lg:mb-6">
              <ContactInfo label="Owner Name" value={contactRoom.ownerName} bg="blue" />
              <ContactInfo label="Phone Number" value={contactRoom.ownerPhone} bg="green" highlight />
              <ContactInfo label="Email" value={contactRoom.ownerEmail} bg="purple" />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <a
                href={`tel:${contactRoom.ownerPhone}`}
                className="flex-1 px-4 py-3 sm:py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <span>📞</span> Call Now
              </a>
              <button
                onClick={() => setShowContactModal(false)}
                className="flex-1 px-4 py-3 sm:py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm sm:text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>


      )}
    </div>
  );
};

// Helper Components
const DetailRow = ({ label, value, highlight }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
    <span className="text-xs sm:text-sm font-semibold w-24 flex-shrink-0">{label}:</span>
    <div className={`text-xs sm:text-sm ${highlight ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>
      {value}
    </div>
  </div>
);

const ContactInfo = ({ label, value, bg, highlight }) => (
  <div className={`p-2.5 sm:p-3 bg-${bg}-50 rounded-lg`}>
    <div className="text-xs text-gray-600">{label}</div>
    <div className={`text-sm sm:text-base font-bold ${highlight ? 'text-green-600' : ''} break-words`}>
      {value}
    </div>
  </div>

 
);


export default Room;