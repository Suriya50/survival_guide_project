import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import pgBanner from "../assets/images/homebann.png";

// PG/Hostel Images (10 different images)
import pg1 from "../assets/pg/pg1.png";
import pg2 from "../assets/pg/pg2.png";
import pg3 from "../assets/pg/pg3.png";
import pg4 from "../assets/pg/pg4.png";
import pg5 from "../assets/pg/pg5.png";
import pg6 from "../assets/pg/pg6.png";
import pg7 from "../assets/pg/pg7.png";
import pg8 from "../assets/pg/pg8.png";
import pg9 from "../assets/pg/pg9.png";
import pg10 from "../assets/pg/pg10.png";

const PG = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedFood, setSelectedFood] = useState("all");
  const [priceRange, setPriceRange] = useState([3000, 15000]);
  const [selectedPG, setSelectedPG] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactPG, setContactPG] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [quickFilters, setQuickFilters] = useState({
    ac: false,
    attachedBathroom: false,
    verified: false
  });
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

  // Chennai Main Areas for PG/Hostels
  const chennaiAreas = [
    "Velachery", "T. Nagar", "Adyar", "Anna Nagar", 
    "KK Nagar", "Nungambakkam", "Mylapore", "Guindy",
    "Porur", "Tambaram", "Perungudi", "Thoraipakkam",
    "OMR", "ECR", "Vadapalani", "Ashok Nagar"
  ];

  // Sample PG/Hostel data - 10 listings
  const pgData = [
    {
      id: 1,
      title: "Boys PG with Food near Metro",
      area: "Velachery",
      location: "Vijaya Nagar, Near Velachery Metro Station",
      type: "Boys PG",
      gender: "boys",
      rent: 6500,
      deposit: 5000,
      sharing: "2/3/4 Sharing",
      food: "Breakfast + Dinner",
      foodIncluded: true,
      acAvailable: false,
      wifi: true,
      rooms: 15,
      bathrooms: "Common",
      availableFrom: "Immediate",
      description: "Clean and safe boys PG near Metro. Homely food, wifi, and CCTV security. Close to IT companies.",
      amenities: ["WiFi", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Parking"],
      images: [pg1, pg1, pg1],
      ownerName: "Kumar",
      ownerPhone: "9876543210",
      ownerEmail: "kumar@email.com",
      verified: true,
      postedDate: "2026-02-15",
    },
    {
      id: 2,
      title: "Ladies PG with AC and Food",
      area: "T. Nagar",
      location: "Near Pondy Bazaar, T. Nagar",
      type: "Ladies PG",
      gender: "girls",
      rent: 8500,
      deposit: 8000,
      sharing: "2 Sharing",
      food: "Breakfast + Lunch + Dinner",
      foodIncluded: true,
      acAvailable: true,
      wifi: true,
      rooms: 10,
      bathrooms: "Attached",
      availableFrom: "01 Mar 2026",
      description: "Premium ladies PG with AC rooms. Homely food 3 times. Near shopping areas and bus stand.",
      amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Fridge", "Washing Machine"],
      images: [pg2, pg2, pg2],
      ownerName: "Priya",
      ownerPhone: "9876543211",
      ownerEmail: "priya@email.com",
      verified: true,
      postedDate: "2026-02-14",
    },
    {
      id: 3,
      title: "Budget Boys Hostel",
      area: "Adyar",
      location: "Gandhi Nagar, Adyar",
      type: "Boys Hostel",
      gender: "boys",
      rent: 4500,
      deposit: 3000,
      sharing: "4 Sharing",
      food: "Only Dinner",
      foodIncluded: true,
      acAvailable: false,
      wifi: true,
      rooms: 20,
      bathrooms: "Common",
      availableFrom: "15 Mar 2026",
      description: "Affordable hostel for students and working men. Basic amenities and safe environment.",
      amenities: ["WiFi", "Food", "Geyser", "Bed", "Fan", "Security"],
      images: [pg3, pg3, pg3],
      ownerName: "Lakshmi",
      ownerPhone: "9876543212",
      ownerEmail: "lakshmi@email.com",
      verified: true,
      postedDate: "2026-02-13",
    },
    {
      id: 4,
      title: "Executive Ladies Hostel",
      area: "Anna Nagar",
      location: "Anna Nagar East, near Roundtana",
      type: "Ladies Hostel",
      gender: "girls",
      rent: 9500,
      deposit: 10000,
      sharing: "2 Sharing",
      food: "Breakfast + Lunch + Dinner",
      foodIncluded: true,
      acAvailable: true,
      wifi: true,
      rooms: 12,
      bathrooms: "Attached",
      availableFrom: "Immediate",
      description: "Premium ladies hostel with all facilities. Near metro and shopping malls. Complete security.",
      amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Fridge", "Washing Machine", "Lift", "Gym"],
      images: [pg4, pg4, pg4],
      ownerName: "Radha",
      ownerPhone: "9876543213",
      ownerEmail: "radha@email.com",
      verified: true,
      postedDate: "2026-02-12",
    },
    {
      id: 5,
      title: "Boys PG near IT Park",
      area: "Perungudi",
      location: "Near Perungudi Signal, OMR",
      type: "Boys PG",
      gender: "boys",
      rent: 7000,
      deposit: 5000,
      sharing: "3 Sharing",
      food: "Breakfast + Dinner",
      foodIncluded: true,
      acAvailable: false,
      wifi: true,
      rooms: 25,
      bathrooms: "Common",
      availableFrom: "Immediate",
      description: "Popular PG for IT professionals. 5 mins walk to OMR bus stop. Many IT companies nearby.",
      amenities: ["WiFi", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Parking"],
      images: [pg5, pg5, pg5],
      ownerName: "Suresh",
      ownerPhone: "9876543214",
      ownerEmail: "suresh@email.com",
      verified: true,
      postedDate: "2026-02-11",
    },
    {
      id: 6,
      title: "Women's PG with Food",
      area: "KK Nagar",
      location: "KK Nagar, near Metro Station",
      type: "Ladies PG",
      gender: "girls",
      rent: 7500,
      deposit: 7000,
      sharing: "2/3 Sharing",
      food: "Breakfast + Lunch + Dinner",
      foodIncluded: true,
      acAvailable: true,
      wifi: true,
      rooms: 8,
      bathrooms: "Attached",
      availableFrom: "20 Mar 2026",
      description: "Safe and clean PG for women. Pure veg food. Close to metro and hospitals.",
      amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Fridge"],
      images: [pg6, pg6, pg6],
      ownerName: "Selvi",
      ownerPhone: "9876543215",
      ownerEmail: "selvi@email.com",
      verified: true,
      postedDate: "2026-02-10",
    },
    {
      id: 7,
      title: "Students Hostel for Boys",
      area: "Guindy",
      location: "Near Guindy Railway Station",
      type: "Boys Hostel",
      gender: "boys",
      rent: 5000,
      deposit: 4000,
      sharing: "4 Sharing",
      food: "Breakfast + Dinner",
      foodIncluded: true,
      acAvailable: false,
      wifi: true,
      rooms: 30,
      bathrooms: "Common",
      availableFrom: "01 Apr 2026",
      description: "Affordable hostel for students. Near colleges and railway station. Study area available.",
      amenities: ["WiFi", "Food", "Geyser", "Bed", "Table", "Chair", "Study Area", "Security"],
      images: [pg7, pg7, pg7],
      ownerName: "Murali",
      ownerPhone: "9876543216",
      ownerEmail: "murali@email.com",
      verified: true,
      postedDate: "2026-02-09",
    },
    {
      id: 8,
      title: "Luxury Ladies PG",
      area: "Nungambakkam",
      location: "Near Nungambakkam Railway Station",
      type: "Ladies PG",
      gender: "girls",
      rent: 12000,
      deposit: 12000,
      sharing: "2 Sharing",
      food: "Breakfast + Lunch + Dinner + Snacks",
      foodIncluded: true,
      acAvailable: true,
      wifi: true,
      rooms: 6,
      bathrooms: "Attached",
      availableFrom: "15 Mar 2026",
      description: "Premium luxury PG for working women. All modern amenities and gourmet food.",
      amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Fridge", "Washing Machine", "Lift", "Gym", "Housekeeping"],
      images: [pg8, pg8, pg8],
      ownerName: "Anand",
      ownerPhone: "9876543217",
      ownerEmail: "anand@email.com",
      verified: true,
      postedDate: "2026-02-08",
    },
    {
      id: 9,
      title: "Boys PG with AC Rooms",
      area: "Porur",
      location: "Near Ramachandra Hospital",
      type: "Boys PG",
      gender: "boys",
      rent: 9000,
      deposit: 8000,
      sharing: "2 Sharing",
      food: "Breakfast + Dinner",
      foodIncluded: true,
      acAvailable: true,
      wifi: true,
      rooms: 10,
      bathrooms: "Attached",
      availableFrom: "Immediate",
      description: "AC rooms for working professionals. Near hospitals and OMR. Good food.",
      amenities: ["WiFi", "AC", "Food", "CCTV", "Geyser", "Bed", "Almirah", "TV", "Parking"],
      images: [pg9, pg9, pg9],
      ownerName: "Venkat",
      ownerPhone: "9876543218",
      ownerEmail: "venkat@email.com",
      verified: true,
      postedDate: "2026-02-07",
    },
    {
      id: 10,
      title: "Budget Ladies Hostel",
      area: "Tambaram",
      location: "Near Tambaram Railway Station",
      type: "Ladies Hostel",
      gender: "girls",
      rent: 4000,
      deposit: 3000,
      sharing: "4 Sharing",
      food: "Only Dinner",
      foodIncluded: true,
      acAvailable: false,
      wifi: true,
      rooms: 15,
      bathrooms: "Common",
      availableFrom: "01 Apr 2026",
      description: "Affordable hostel for students and working women. Safe and secure.",
      amenities: ["WiFi", "Food", "Geyser", "Bed", "Fan", "Security"],
      images: [pg10, pg10, pg10],
      ownerName: "Priya",
      ownerPhone: "9876543219",
      ownerEmail: "priya@email.com",
      verified: false,
      postedDate: "2026-02-06",
    },
  ];

  // Filter PG/Hostels based on selections
  const filteredPG = pgData.filter(pg => {
    if (selectedArea !== "all" && pg.area !== selectedArea) return false;
    if (selectedGender !== "all" && pg.gender !== selectedGender) return false;
    if (selectedFood !== "all") {
      if (selectedFood === "included" && !pg.foodIncluded) return false;
      if (selectedFood === "without" && pg.foodIncluded) return false;
    }
    if (pg.rent < priceRange[0] || pg.rent > priceRange[1]) return false;
    if (quickFilters.ac && !pg.acAvailable) return false;
    if (quickFilters.attachedBathroom && pg.bathrooms !== "Attached") return false;
    if (quickFilters.verified && !pg.verified) return false;
    return true;
  });

  // Sort PG/Hostels
  const sortedPG = [...filteredPG].sort((a, b) => {
    if (sortBy === "price-low") return a.rent - b.rent;
    if (sortBy === "price-high") return b.rent - a.rent;
    if (sortBy === "popular") return b.verified ? 1 : -1;
    return new Date(b.postedDate) - new Date(a.postedDate);
  });

  // Handle contact owner
  const handleContact = (pg) => {
    setContactPG(pg);
    setShowContactModal(true);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedGender("all");
    setSelectedFood("all");
    setPriceRange([3000, 15000]);
    setQuickFilters({ ac: false, attachedBathroom: false, verified: false });
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedArea !== "all") count++;
    if (selectedGender !== "all") count++;
    if (selectedFood !== "all") count++;
    if (quickFilters.ac) count++;
    if (quickFilters.attachedBathroom) count++;
    if (quickFilters.verified) count++;
    return count;
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden">
        <img
          src={pgBanner}
          alt="PG and Hostels in Chennai"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 flex items-center">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 sm:mb-2 md:mb-4">
                <span className="text-yellow-300">PG & Hostels</span>
                <br className="block sm:hidden" /> in Chennai
              </h1>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-200 mb-2 sm:mb-3 md:mb-4 lg:mb-6">
                Safe and affordable accommodation for boys and girls
              </p>
              <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs md:text-sm flex-wrap">
                <span className="text-blue-200">Home</span>
                <span className="text-blue-200">›</span>
                <span className="text-blue-200">Survival Guide</span>
                <span className="text-blue-200">›</span>
                <span className="text-white font-semibold">PG & Hostels</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 xl:py-12">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 lg:gap-6 xl:gap-8">
          {/* Mobile Filter Toggle and Summary */}
          {isMobile && (
            <div className="sticky top-0 z-30 bg-white shadow-md rounded-lg p-2 sm:p-3 mb-1 sm:mb-2">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-between bg-blue-600 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base sm:text-lg">🔍</span>
                  <span className="font-semibold text-sm sm:text-base">Filter PG/Hostels</span>
                </span>
                <div className="flex items-center gap-2">
                  {getActiveFiltersCount() > 0 && (
                    <span className="bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded-full">
                      {getActiveFiltersCount()}
                    </span>
                  )}
                  <span className="text-lg sm:text-xl">{isFilterOpen ? '−' : '+'}</span>
                </div>
              </button>
              
              {/* Active Filters Summary - Mobile */}
              {getActiveFiltersCount() > 0 && !isFilterOpen && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                  {selectedArea !== "all" && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                      {selectedArea}
                      <button onClick={() => setSelectedArea("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {selectedGender !== "all" && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                      {selectedGender === "boys" ? "👨 Boys" : "👩 Girls"}
                      <button onClick={() => setSelectedGender("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {selectedFood !== "all" && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                      {selectedFood === "included" ? "🍛 Food" : "🚫 No Food"}
                      <button onClick={() => setSelectedFood("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {quickFilters.ac && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                      ❄️ AC
                      <button onClick={() => setQuickFilters({...quickFilters, ac: false})} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Sidebar - Filters - Mobile Responsive Drawer */}
          <div className={`
            ${isMobile ? 'fixed inset-0 z-50 bg-black/50 transition-opacity duration-300' : 'lg:w-72 xl:w-80 flex-shrink-0'}
            ${isMobile && !isFilterOpen ? 'hidden' : ''}
          `}>
            <div className={`
              bg-white rounded-2xl shadow-xl
              ${isMobile ? 'absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-b-none rounded-t-2xl p-4 sm:p-5' : 'sticky top-20 lg:top-24 p-4 sm:p-5 lg:p-6'}
            `}>
              {/* Mobile Header */}
              {isMobile && (
                <div className="flex justify-between items-center mb-3 sm:mb-4 pb-2 sm:pb-3 border-b">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-base sm:text-lg">🔍</span> Filter PG/Hostels
                  </h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Desktop Header */}
              {!isMobile && (
                <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-5 lg:mb-6 text-gray-800 flex items-center gap-2">
                  <span className="text-base sm:text-lg">🔍</span> Filter PG/Hostels
                </h2>
              )}

              {/* Filter Content */}
              <div className="space-y-4 sm:space-y-5">
                {/* Area Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Area
                  </label>
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
                  >
                    <option value="all">All Areas</option>
                    {chennaiAreas.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                {/* Gender Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    For
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      onClick={() => setSelectedGender("all")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedGender === "all"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedGender("boys")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedGender === "boys"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      👨 Boys
                    </button>
                    <button
                      onClick={() => setSelectedGender("girls")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedGender === "girls"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      👩 Girls
                    </button>
                  </div>
                </div>

                {/* Food Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Food
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      onClick={() => setSelectedFood("all")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedFood === "all"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedFood("included")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedFood === "included"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      🍛 Included
                    </button>
                    <button
                      onClick={() => setSelectedFood("without")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                        selectedFood === "without"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Without
                    </button>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Monthly Rent: {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                  </label>
                  <div className="flex flex-col gap-2">
                    <input
                      type="range"
                      min="3000"
                      max="15000"
                      step="500"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full h-1.5 sm:h-2"
                    />
                    <input
                      type="range"
                      min="3000"
                      max="15000"
                      step="500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-1.5 sm:h-2"
                    />
                  </div>
                </div>

                {/* Quick Filters */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Quick Filters
                  </label>
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.ac}
                        onChange={(e) => setQuickFilters({...quickFilters, ac: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>AC Available</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.attachedBathroom}
                        onChange={(e) => setQuickFilters({...quickFilters, attachedBathroom: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Attached Bathroom</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.verified}
                        onChange={(e) => setQuickFilters({...quickFilters, verified: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Verified Only</span>
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={resetFilters}
                    className="flex-1 px-3 py-2 sm:py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-xs sm:text-sm font-medium"
                  >
                    Reset
                  </button>
                  {isMobile && (
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="flex-1 px-3 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs sm:text-sm font-medium"
                    >
                      Apply ({filteredPG.length})
                    </button>
                  )}
                </div>

                {/* Results Count - Mobile */}
                {isMobile && (
                  <div className="text-center text-xs sm:text-sm text-gray-600 pt-2 border-t">
                    Found {filteredPG.length} PG/Hostels
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content - PG/Hostel Listings */}
          <div className="flex-1">
            {/* Sort Bar - Mobile Optimized */}
            <div className="bg-white rounded-xl shadow-md p-2 sm:p-3 lg:p-4 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2">
                <div className="text-xs sm:text-sm lg:text-base text-gray-700">
                  <span className="font-semibold">{filteredPG.length}</span> PG/Hostels available
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs lg:text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded-lg focus:outline-none text-[10px] sm:text-xs lg:text-sm"
                  >
                    <option value="latest">Latest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Popular</option>
                  </select>
                </div>
              </div>
            </div>

            {/* PG/Hostel Grid - Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
              {sortedPG.map((pg) => (
                <div
                  key={pg.id}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
                >
                  {/* PG Image */}
                  <div className="relative h-36 xs:h-40 sm:h-44 md:h-48 overflow-hidden">
                    <img
                      src={pg.images[0]}
                      alt={pg.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      loading="lazy"
                    />
                    {pg.verified && (
                      <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 bg-green-500 text-white text-[8px] xs:text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1">
                        <span>✓</span> Verified
                      </div>
                    )}
                    <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-purple-600 text-white text-[8px] xs:text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded-full">
                      {pg.gender === "boys" ? "👨 Boys" : "👩 Girls"}
                    </div>
                  </div>

                  {/* PG Details */}
                  <div className="p-2.5 sm:p-3 lg:p-4 xl:p-5">
                    <h3 className="text-xs sm:text-sm lg:text-base xl:text-lg font-bold text-gray-800 mb-1 sm:mb-1.5 lg:mb-2 line-clamp-1">
                      {pg.title}
                    </h3>
                    
                    <div className="flex items-center gap-0.5 sm:gap-1 text-gray-600 text-[10px] sm:text-xs lg:text-sm mb-1.5 sm:mb-2 lg:mb-3">
                      <span className="text-xs">📍</span>
                      <span className="truncate">{pg.area}</span>
                    </div>

                    {/* Price and Sharing */}
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2 lg:mb-3">
                      <div>
                        <span className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-blue-600">
                          {formatCurrency(pg.rent)}
                        </span>
                        <span className="text-[8px] xs:text-[10px] sm:text-xs text-gray-500">/mo</span>
                      </div>
                      <div className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        {pg.sharing}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 lg:gap-2 mb-1.5 sm:mb-2 lg:mb-3">
                      {pg.foodIncluded && (
                        <span className="px-1.5 sm:px-2 py-0.5 bg-green-50 text-green-600 text-[8px] xs:text-[10px] sm:text-xs rounded-full flex items-center gap-0.5">
                          <span>🍛</span> Food
                        </span>
                      )}
                      {pg.acAvailable && (
                        <span className="px-1.5 sm:px-2 py-0.5 bg-blue-50 text-blue-600 text-[8px] xs:text-[10px] sm:text-xs rounded-full">
                          ❄️ AC
                        </span>
                      )}
                      {pg.wifi && (
                        <span className="px-1.5 sm:px-2 py-0.5 bg-purple-50 text-purple-600 text-[8px] xs:text-[10px] sm:text-xs rounded-full">
                          📶 WiFi
                        </span>
                      )}
                    </div>

                    {/* Bathroom Type - Always visible on mobile */}
                    <div className="mb-1.5 sm:mb-2 lg:mb-3">
                      <span className="inline-block px-1.5 sm:px-2 py-0.5 bg-gray-100 text-gray-600 text-[8px] xs:text-[10px] sm:text-xs rounded-full">
                        {pg.bathrooms === "Attached" ? "🚽 Attached Bath" : "🚽 Common Bath"}
                      </span>
                    </div>

                    {/* Amenities Preview - Responsive */}
                    <div className="hidden xs:flex flex-wrap gap-1 sm:gap-1.5 lg:gap-2 mb-2 sm:mb-3 lg:mb-4">
                      {pg.amenities.slice(0, isMobile ? 2 : 3).map((item, index) => (
                        <span key={index} className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                          {item}
                        </span>
                      ))}
                      {pg.amenities.length > (isMobile ? 2 : 3) && (
                        <span className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                          +{pg.amenities.length - (isMobile ? 2 : 3)}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1 sm:gap-1.5 lg:gap-2 mt-1.5 sm:mt-2">
                      <button
                        onClick={() => setSelectedPG(pg)}
                        className="flex-1 px-1.5 sm:px-2 lg:px-3 py-1 sm:py-1.5 lg:py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-[9px] xs:text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleContact(pg)}
                        className="flex-1 px-1.5 sm:px-2 lg:px-3 py-1 sm:py-1.5 lg:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-[9px] xs:text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredPG.length === 0 && (
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 lg:p-8 xl:p-12 text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-2 sm:mb-3 lg:mb-4">🏘️</div>
                <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800 mb-1 sm:mb-2">No PG/Hostels Found</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 lg:mb-4">Try adjusting your filters</p>
                <button
                  onClick={resetFilters}
                  className="px-3 sm:px-4 lg:px-5 xl:px-6 py-1.5 sm:py-2 lg:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs sm:text-sm"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PG/Hostel Details Modal - Mobile Optimized */}
      {selectedPG && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="p-3 sm:p-4 lg:p-5 xl:p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-2 sm:mb-3 lg:mb-4 sticky top-0 bg-white py-2 border-b">
                <h2 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800">PG/Hostel Details</h2>
                <button
                  onClick={() => setSelectedPG(null)}
                  className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
                >
                  ✕
                </button>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-3 gap-1 sm:gap-1.5 lg:gap-2 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
                {selectedPG.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`PG ${index + 1}`}
                    className="w-full h-14 xs:h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 object-cover rounded-lg"
                    loading="lazy"
                  />
                ))}
              </div>

              {/* PG Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
                <div>
                  <h3 className="text-xs sm:text-sm lg:text-base xl:text-lg font-bold mb-1.5 sm:mb-2 lg:mb-3">{selectedPG.title}</h3>
                  <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 lg:mb-4">{selectedPG.description}</p>
                  
                  <div className="space-y-1 sm:space-y-1.5 lg:space-y-2">
                    <DetailRow label="📍 Location" value={selectedPG.location} />
                    <DetailRow label="💰 Rent" value={`${formatCurrency(selectedPG.rent)}/month`} highlight />
                    <DetailRow label="💵 Deposit" value={formatCurrency(selectedPG.deposit)} />
                    <DetailRow label="🛏️ Sharing" value={selectedPG.sharing} />
                    <DetailRow label="🍛 Food" value={selectedPG.food} />
                    <DetailRow label="🚽 Bathrooms" value={selectedPG.bathrooms} />
                    <DetailRow label="📅 Available" value={selectedPG.availableFrom} />
                    <DetailRow 
                      label="👥 For" 
                      value={
                        <span className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] xs:text-xs ${
                          selectedPG.gender === "boys" 
                            ? "bg-blue-100 text-blue-600" 
                            : "bg-pink-100 text-pink-600"
                        }`}>
                          {selectedPG.type}
                        </span>
                      } 
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm lg:text-base xl:text-lg font-bold mb-1.5 sm:mb-2 lg:mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 gap-1 sm:gap-1.5 lg:gap-2">
                    {selectedPG.amenities.map((item, index) => (
                      <div key={index} className="flex items-center gap-1 sm:gap-1.5 text-[10px] xs:text-xs">
                        <span className="text-green-500 text-xs">✓</span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Contact Section */}
                  <div className="mt-3 sm:mt-4 lg:mt-5 xl:mt-6 p-2 sm:p-3 lg:p-4 bg-blue-50 rounded-xl">
                    <h4 className="font-bold mb-1.5 sm:mb-2 lg:mb-3 text-xs sm:text-sm">Contact Owner</h4>
                    <div className="space-y-1 sm:space-y-1.5 lg:space-y-2 text-[10px] xs:text-xs sm:text-sm">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">👤</span>
                        <span>{selectedPG.ownerName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">📞</span>
                        <span className="font-bold">{selectedPG.ownerPhone}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">📧</span>
                        <span className="truncate">{selectedPG.ownerEmail}</span>
                      </div>
                    </div>
                    <a
                      href={`tel:${selectedPG.ownerPhone}`}
                      className="block w-full mt-2 sm:mt-3 lg:mt-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center text-[10px] xs:text-xs sm:text-sm"
                    >
                      Call Now
                    </a>
                  </div>

                  {/* Posted Date */}
                  <div className="mt-2 sm:mt-3 lg:mt-4 text-[10px] xs:text-xs text-gray-500">
                    Posted on: {selectedPG.postedDate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactPG && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full p-3 sm:p-4 lg:p-5 xl:p-6">
            <div className="flex justify-between items-center mb-2 sm:mb-3 lg:mb-4">
              <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold">Contact Owner</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="text-center mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-1 sm:mb-2 lg:mb-3">🏘️</div>
              <h4 className="font-bold text-xs sm:text-sm lg:text-base mb-0.5 sm:mb-1">{contactPG.title}</h4>
              <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600">{contactPG.area}</p>
            </div>

            <div className="space-y-2 sm:space-y-2.5 lg:space-y-3 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <ContactInfo label="Owner Name" value={contactPG.ownerName} bg="blue" />
              <ContactInfo label="Phone Number" value={contactPG.ownerPhone} bg="green" highlight />
              <ContactInfo label="Email" value={contactPG.ownerEmail} bg="purple" />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 lg:gap-3">
              <a
                href={`tel:${contactPG.ownerPhone}`}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
              >
                <span>📞</span> Call Now
              </a>
              <button
                onClick={() => setShowContactModal(false)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-xs sm:text-sm"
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
  <div className="flex flex-col sm:flex-row sm:items-start gap-0.5 sm:gap-1.5 lg:gap-2">
    <span className="text-[10px] xs:text-xs sm:text-sm font-semibold w-20 sm:w-24 flex-shrink-0">{label}:</span>
    <div className={`text-[10px] xs:text-xs sm:text-sm ${highlight ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>
      {value}
    </div>
  </div>
);

const ContactInfo = ({ label, value, bg, highlight }) => (
  <div className={`p-2 sm:p-2.5 lg:p-3 bg-${bg}-50 rounded-lg`}>
    <div className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600">{label}</div>
    <div className={`text-xs xs:text-sm sm:text-base font-bold ${highlight ? 'text-green-600' : ''} break-words`}>
      {value}
    </div>
  </div>
);

export default PG;