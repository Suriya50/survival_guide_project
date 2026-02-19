import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import travelBanner from "../assets/images/homebann.png";

const Travel = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedRouteType, setSelectedRouteType] = useState("all");
  const [selectedTravelMode, setSelectedTravelMode] = useState("all");
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactTravel, setContactTravel] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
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

  // Chennai Areas
  const chennaiAreas = [
    "Velachery", "T. Nagar", "Adyar", "Anna Nagar", 
    "KK Nagar", "Mylapore", "Guindy", "Porur",
    "Tambaram", "Perungudi", "OMR", "Vadapalani",
    "Central", "Egmore", "Broadway", "Parrys"
  ];

  // 10 Travel Routes Data
  const travelData = [
    {
      id: 1,
      from: "Velachery",
      to: "T. Nagar",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "21G, 23C, 47D, 54B",
      via: "Guindy, Saidapet, Ashok Nagar",
      duration: "35-45 mins",
      frequency: "Every 5 mins",
      fare: "₹15-20",
      firstBus: "5:30 AM",
      lastBus: "10:30 PM",
      description: "Frequent buses from Velachery to T. Nagar.",
      tips: "Avoid 9-11 AM & 5-8 PM rush hours",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 2,
      from: "Adyar",
      to: "Anna Nagar",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "47A, 47D, 23M, 12H",
      via: "Saidapet, T. Nagar, Arumbakkam",
      duration: "50-60 mins",
      frequency: "Every 7 mins",
      fare: "₹20-25",
      firstBus: "5:15 AM",
      lastBus: "10:15 PM",
      description: "Direct buses from Adyar to Anna Nagar.",
      tips: "Take metro from Adyar to Anna Nagar East",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 3,
      from: "Guindy",
      to: "OMR",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "19B, 19C, 570S, 102B",
      via: "Perungudi, Thoraipakkam",
      duration: "40-50 mins",
      frequency: "Every 3 mins",
      fare: "₹20-25",
      firstBus: "5:00 AM",
      lastBus: "11:00 PM",
      description: "Frequent buses to OMR IT corridor.",
      tips: "Use AC bus 19A for comfort",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 4,
      from: "Central",
      to: "Tambaram",
      routeType: "Train Route",
      travelMode: "Train",
      busNumbers: "Beach - Tambaram Line",
      via: "Egmore, Guindy",
      duration: "35-40 mins",
      frequency: "Every 10 mins",
      fare: "₹10-15",
      firstTrain: "4:00 AM",
      lastTrain: "11:45 PM",
      description: "Fastest way to reach Tambaram.",
      tips: "Second class ₹10, First class ₹50",
      contactName: "Southern Railway",
      contactPhone: "139",
      verified: true,
    },
    {
      id: 5,
      from: "Velachery",
      to: "Central",
      routeType: "Metro Route",
      travelMode: "Metro",
      busNumbers: "Blue Line",
      via: "Guindy, Egmore",
      duration: "25-30 mins",
      frequency: "Every 7 mins",
      fare: "₹40-50",
      firstMetro: "6:00 AM",
      lastMetro: "10:00 PM",
      description: "AC metro from Velachery to Central.",
      tips: "Get Metro Card for 10% discount",
      contactName: "Chennai Metro",
      contactPhone: "1800-425-12345",
      verified: true,
    },
    {
      id: 6,
      from: "T. Nagar",
      to: "Porur",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "54B, 54D, 70H, 70V",
      via: "Vadapalani, Valasaravakkam",
      duration: "30-40 mins",
      frequency: "Every 5 mins",
      fare: "₹15-18",
      firstBus: "5:45 AM",
      lastBus: "10:45 PM",
      description: "Direct buses to Porur.",
      tips: "Route 70H is less crowded",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 7,
      from: "Broadway",
      to: "Anna Nagar",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "24B, 24C, 27D, 29A",
      via: "Central, Egmore",
      duration: "35-45 mins",
      frequency: "Every 5 mins",
      fare: "₹15-18",
      firstBus: "5:30 AM",
      lastBus: "10:30 PM",
      description: "Buses from Broadway to Anna Nagar.",
      tips: "Bus 24B is direct and faster",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 8,
      from: "Tambaram",
      to: "Velachery",
      routeType: "Bus Route",
      travelMode: "Bus",
      busNumbers: "51D, 51H, 51M, 70V",
      via: "Pallavaram, Guindy",
      duration: "45-55 mins",
      frequency: "Every 4 mins",
      fare: "₹18-22",
      firstBus: "5:00 AM",
      lastBus: "11:00 PM",
      description: "Frequent buses via GST Road.",
      tips: "Use 51D AC bus for comfort",
      contactName: "MTC Enquiry",
      contactPhone: "1800-425-1234",
      verified: true,
    },
    {
      id: 9,
      from: "Guindy",
      to: "Velachery",
      routeType: "Metro Route",
      travelMode: "Metro",
      busNumbers: "Blue Line",
      via: "Little Mount",
      duration: "8-10 mins",
      frequency: "Every 7 mins",
      fare: "₹20-25",
      firstMetro: "6:00 AM",
      lastMetro: "10:00 PM",
      description: "Quick metro connection.",
      tips: "Best during peak traffic",
      contactName: "Chennai Metro",
      contactPhone: "1800-425-12345",
      verified: true,
    },
    {
      id: 10,
      from: "Tambaram",
      to: "Velachery",
      routeType: "Travel Tips",
      travelMode: "Train + Bus",
      busNumbers: "Train to Guindy + Bus",
      via: "Train: Tambaram to Guindy",
      duration: "30-35 mins",
      frequency: "Train 10 mins, Bus 3 mins",
      fare: "₹25-30",
      firstTrain: "4:00 AM",
      lastTrain: "11:45 PM",
      description: "Train to Guindy then bus/metro.",
      tips: "Faster during peak hours",
      contactName: "Travel Tip",
      contactPhone: "NA",
      verified: false,
    },
  ];

  const routeTypes = ["Bus Route", "Train Route", "Metro Route", "Travel Tips"];
  const travelModes = ["Bus", "Train", "Metro", "Train + Bus"];

  const filteredTravel = travelData.filter(travel => {
    if (selectedArea !== "all") {
      if (travel.from !== selectedArea && travel.to !== selectedArea) return false;
    }
    if (selectedRouteType !== "all" && travel.routeType !== selectedRouteType) return false;
    if (selectedTravelMode !== "all" && travel.travelMode !== selectedTravelMode) return false;
    return true;
  });

  const handleContact = (travel) => {
    setContactTravel(travel);
    setShowContactModal(true);
  };

  const getRouteTypeColor = (type) => {
    switch(type) {
      case "Bus Route": return "bg-blue-100 text-blue-600";
      case "Train Route": return "bg-green-100 text-green-600";
      case "Metro Route": return "bg-purple-100 text-purple-600";
      case "Travel Tips": return "bg-orange-100 text-orange-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getModeIcon = (mode) => {
    switch(mode) {
      case "Bus": return "🚌";
      case "Train": return "🚂";
      case "Metro": return "🚇";
      case "Train + Bus": return "🚂+🚌";
      default: return "🚌";
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedRouteType("all");
    setSelectedTravelMode("all");
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedArea !== "all") count++;
    if (selectedRouteType !== "all") count++;
    if (selectedTravelMode !== "all") count++;
    return count;
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[150px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] overflow-hidden">
        <img
          src={travelBanner}
          alt="Chennai Travel Routes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-green-900/90 flex items-center">
          <div className="container mx-auto px-3 sm:px-4">
            <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">
              <span className="text-yellow-300">Chennai Travel Routes</span>
            </h1>
            <p className="text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-200">
              Bus • Train • Metro • Travel Tips
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 md:py-5 lg:py-6">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-5">
          {/* Mobile Filter Toggle */}
          {isMobile && (
            <div className="sticky top-0 z-30 bg-white shadow-md rounded-lg p-2 sm:p-3 mb-1">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-between bg-blue-600 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base sm:text-lg">🔍</span>
                  <span className="font-semibold text-sm sm:text-base">Filter Routes</span>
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
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2">
                  {selectedArea !== "all" && (
                    <span className="bg-blue-100 text-blue-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {selectedArea}
                      <button onClick={() => setSelectedArea("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {selectedRouteType !== "all" && (
                    <span className="bg-blue-100 text-blue-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {selectedRouteType}
                      <button onClick={() => setSelectedRouteType("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Sidebar - Filters - Mobile Responsive Drawer */}
          <div className={`
            ${isMobile ? 'fixed inset-0 z-50 bg-black/50 transition-opacity duration-300' : 'lg:w-64 xl:w-72 flex-shrink-0'}
            ${isMobile && !isFilterOpen ? 'hidden' : ''}
          `}>
            <div className={`
              bg-white rounded-2xl shadow-xl
              ${isMobile ? 'absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-b-none rounded-t-2xl p-3 sm:p-4' : 'sticky top-20 lg:top-24 p-3 sm:p-4'}
            `}>
              {/* Mobile Header */}
              {isMobile && (
                <div className="flex justify-between items-center mb-2 sm:mb-3 pb-2 border-b">
                  <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                    <span>🔍</span> Filter Routes
                  </h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Desktop Header */}
              {!isMobile && (
                <h2 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-gray-800 flex items-center gap-2">
                  <span>🔍</span> Filter Routes
                </h2>
              )}

              {/* Filter Content */}
              <div className="space-y-2.5 sm:space-y-3">
                {/* Area Filter */}
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Areas</option>
                  {chennaiAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>

                {/* Route Type Filter */}
                <select
                  value={selectedRouteType}
                  onChange={(e) => setSelectedRouteType(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Route Types</option>
                  {routeTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                {/* Travel Mode Filter */}
                <select
                  value={selectedTravelMode}
                  onChange={(e) => setSelectedTravelMode(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1 sm:mb-2"
                >
                  <option value="all">All Travel Modes</option>
                  {travelModes.map(mode => (
                    <option key={mode} value={mode}>{mode}</option>
                  ))}
                </select>

                {/* Action Buttons */}
                <div className="flex gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                  <button 
                    onClick={resetFilters} 
                    className="flex-1 bg-gray-200 hover:bg-gray-300 py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium transition"
                  >
                    Reset
                  </button>
                  {isMobile && (
                    <button 
                      onClick={() => setIsFilterOpen(false)} 
                      className="flex-1 bg-blue-600 text-white py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium hover:bg-blue-700 transition"
                    >
                      Apply ({filteredTravel.length})
                    </button>
                  )}
                </div>

                {/* Results Count - Desktop */}
                {!isMobile && (
                  <p className="text-center text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mt-1 sm:mt-2">
                    Found {filteredTravel.length} routes
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Travel Routes Cards - Responsive */}
          <div className="flex-1">
            {/* Results Summary for Mobile */}
            {isMobile && !isFilterOpen && (
              <div className="bg-white rounded-lg shadow-sm p-2 mb-2 sm:mb-3">
                <p className="text-[10px] xs:text-xs text-gray-600 text-center">
                  <span className="font-semibold text-blue-600">{filteredTravel.length}</span> travel routes found
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
              {filteredTravel.map((travel) => (
                <div key={travel.id} className="bg-white rounded-lg shadow-sm hover:shadow border border-gray-100 p-2 sm:p-2.5 md:p-3">
                  
                  {/* Header */}
                  <div className="flex justify-between items-center mb-1 sm:mb-1.5">
                    <h3 className="font-bold text-[10px] xs:text-xs sm:text-sm truncate max-w-[80%]">
                      {travel.from} <span className="text-[8px] xs:text-[9px] sm:text-xs text-gray-400">→</span> {travel.to}
                    </h3>
                    {travel.verified && (
                      <span className="bg-green-500 text-white text-[6px] xs:text-[7px] sm:text-[8px] px-1 py-0.5 rounded">✓</span>
                    )}
                  </div>

                  {/* Type & Mode Row */}
                  <div className="flex flex-wrap gap-0.5 sm:gap-1 mb-1 sm:mb-1.5">
                    <span className={`text-[7px] xs:text-[8px] sm:text-[9px] px-1 sm:px-1.5 py-0.5 rounded-full ${getRouteTypeColor(travel.routeType)}`}>
                      {travel.routeType}
                    </span>
                    <span className="bg-gray-100 text-gray-600 text-[7px] xs:text-[8px] sm:text-[9px] px-1 sm:px-1.5 py-0.5 rounded-full">
                      {getModeIcon(travel.travelMode)} {travel.travelMode}
                    </span>
                  </div>

                  {/* Route Numbers */}
                  <div className="mb-0.5 sm:mb-1">
                    <span className="text-[8px] xs:text-[9px] sm:text-[10px] font-medium">🚍 </span>
                    <span className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-700">{travel.busNumbers}</span>
                  </div>

                  {/* Via - Truncated */}
                  <div className="mb-0.5 sm:mb-1">
                    <span className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-500 truncate block">
                      Via: {travel.via.length > 25 ? travel.via.substring(0, 22) + '...' : travel.via}
                    </span>
                  </div>

                  {/* Duration & Fare Row */}
                  <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <span className="text-[7px] xs:text-[8px] sm:text-[9px]">⏱️</span>
                      <span className="text-[8px] xs:text-[9px] sm:text-[10px] font-medium text-blue-600">{travel.duration}</span>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <span className="text-[7px] xs:text-[8px] sm:text-[9px]">💰</span>
                      <span className="text-[8px] xs:text-[9px] sm:text-[10px] font-medium text-green-600">{travel.fare}</span>
                    </div>
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] text-gray-400">{travel.frequency}</span>
                  </div>

                  {/* Timing */}
                  <div className="flex items-center gap-1 sm:gap-1.5 text-[6px] xs:text-[7px] sm:text-[8px] text-gray-500 mb-1 sm:mb-1.5">
                    <span>🕒 {travel.firstBus || travel.firstTrain || travel.firstMetro}</span>
                    <span>-</span>
                    <span>{travel.lastBus || travel.lastTrain || travel.lastMetro}</span>
                  </div>

                  {/* Description - One line */}
                  <p className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-600 mb-1 sm:mb-1.5 truncate">
                    {travel.description}
                  </p>

                  {/* Tip - Small */}
                  <div className="bg-yellow-50 p-1 sm:p-1.5 rounded mb-1.5 sm:mb-2">
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] font-medium">💡 </span>
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] text-gray-600 truncate block">
                      {travel.tips}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-1 sm:gap-1.5">
                    <button 
                      onClick={() => setSelectedRoute(travel)} 
                      className="flex-1 text-[7px] xs:text-[8px] sm:text-[9px] border border-blue-600 text-blue-600 py-1 sm:py-1.5 rounded hover:bg-blue-50 transition"
                    >
                      Details
                    </button>
                    {travel.contactPhone !== "NA" && (
                      <button 
                        onClick={() => handleContact(travel)} 
                        className="flex-1 text-[7px] xs:text-[8px] sm:text-[9px] bg-blue-600 text-white py-1 sm:py-1.5 rounded hover:bg-blue-700 transition"
                      >
                        Enquiry
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredTravel.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 text-center">
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">🚍</div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-800 mb-1">No Routes Found</h3>
                <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mb-2 sm:mb-3">Try adjusting your filters</p>
                <button
                  onClick={resetFilters}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-[9px] xs:text-[10px] sm:text-xs"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal - Mobile Optimized */}
      {selectedRoute && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-3 sm:p-4">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-2 sticky top-0 bg-white py-1 border-b">
                <h3 className="font-bold text-xs sm:text-sm">{selectedRoute.from} → {selectedRoute.to}</h3>
                <button onClick={() => setSelectedRoute(null)} className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs">
                  ✕
                </button>
              </div>

              <div className="space-y-1.5 sm:space-y-2 text-[9px] xs:text-[10px] sm:text-xs mb-2 sm:mb-3">
                <div className="bg-blue-50 p-1.5 sm:p-2 rounded">
                  <p><span className="font-medium">Type:</span> {selectedRoute.routeType} ({selectedRoute.travelMode})</p>
                </div>

                <p><span className="font-medium">Numbers:</span> {selectedRoute.busNumbers}</p>
                <p><span className="font-medium">Via:</span> {selectedRoute.via}</p>
                
                <div className="grid grid-cols-2 gap-1 text-[8px] xs:text-[9px] sm:text-xs">
                  <p><span className="font-medium">Duration:</span> <span className="text-blue-600">{selectedRoute.duration}</span></p>
                  <p><span className="font-medium">Fare:</span> <span className="text-green-600">{selectedRoute.fare}</span></p>
                  <p><span className="font-medium">First:</span> {selectedRoute.firstBus || selectedRoute.firstTrain || selectedRoute.firstMetro}</p>
                  <p><span className="font-medium">Last:</span> {selectedRoute.lastBus || selectedRoute.lastTrain || selectedRoute.lastMetro}</p>
                </div>

                <p className="text-gray-600">{selectedRoute.description}</p>
                
                <div className="bg-yellow-50 p-1.5 sm:p-2 rounded">
                  <p className="font-medium text-[8px] xs:text-[9px] sm:text-xs">💡 {selectedRoute.tips}</p>
                </div>

                {selectedRoute.contactPhone !== "NA" && (
                  <div className="bg-green-50 p-1.5 sm:p-2 rounded">
                    <p className="font-medium text-[9px] xs:text-[10px] sm:text-sm">📞 {selectedRoute.contactPhone}</p>
                    <p className="text-[7px] xs:text-[8px] sm:text-[9px]">{selectedRoute.contactName}</p>
                  </div>
                )}
              </div>

              {selectedRoute.contactPhone !== "NA" && (
                <div className="flex gap-1.5 sm:gap-2">
                  <a 
                    href={`tel:${selectedRoute.contactPhone}`} 
                    className="flex-1 bg-green-600 text-white text-center py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-sm hover:bg-green-700 transition"
                  >
                    📞 Call
                  </a>
                  <button 
                    onClick={() => {
                      setSelectedRoute(null);
                      handleContact(selectedRoute);
                    }}
                    className="flex-1 bg-blue-600 text-white text-center py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-sm hover:bg-blue-700 transition"
                  >
                    📋 Info
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactTravel && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-sm w-full p-3 sm:p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-xs sm:text-sm">Transport Enquiry</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs"
              >
                ✕
              </button>
            </div>

            <div className="bg-green-50 p-2 sm:p-3 rounded-lg mb-2 sm:mb-3 text-center">
              <p className="text-[8px] xs:text-[9px] sm:text-xs text-gray-600">{contactTravel.from} → {contactTravel.to}</p>
              <p className="text-base sm:text-lg md:text-xl font-bold text-green-600">{contactTravel.contactPhone}</p>
              <p className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-500">{contactTravel.contactName}</p>
            </div>

            <div className="flex gap-1.5 sm:gap-2">
              <a 
                href={`tel:${contactTravel.contactPhone}`} 
                className="flex-1 bg-green-600 text-white py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-xs text-center hover:bg-green-700 transition"
              >
                📞 Call
              </a>
              <button 
                onClick={() => setShowContactModal(false)} 
                className="flex-1 border border-gray-300 py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-xs hover:bg-gray-50 transition"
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

export default Travel;