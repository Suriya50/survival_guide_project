import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import foodBanner from "../assets/images/homebann.png";

const Food = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedFoodType, setSelectedFoodType] = useState("all");
  const [priceRange, setPriceRange] = useState([1000, 4000]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactFood, setContactFood] = useState(null);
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
    "Tambaram", "Perungudi", "OMR", "Vadapalani"
  ];

  // EXACTLY 10 FOOD SHOPS - All will show by default
  const foodData = [
    // SHOP 1 - Velachery
    {
      id: 1,
      name: "Sri Lakshmi Tiffin Service",
      type: "Tiffin Service",
      area: "Velachery",
      location: "Vijaya Nagar, Near Metro Station",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 1800,
      priceType: "monthly",
      meals: "Breakfast, Lunch, Dinner",
      timing: "7:30 AM - 8:00 PM",
      delivery: true,
      description: "Homely veg tiffin. Good for bachelors.",
      popular: "Idli, Dosa, Sambar Rice",
      contactName: "Lakshmi",
      contactPhone: "9876543210",
      verified: true,
      rating: 4.5,
    },
    // SHOP 2 - T. Nagar
    {
      id: 2,
      name: "Anjappar Chettinad",
      type: "Restaurant",
      area: "T. Nagar",
      location: "Near Pondy Bazaar",
      foodType: "Non-Veg",
      cuisine: "Chettinad",
      price: 160,
      priceType: "per meal",
      meals: "Lunch, Dinner",
      timing: "12 PM - 3:30 PM, 7 PM - 10:30 PM",
      delivery: true,
      description: "Famous for Chicken Biryani ₹160",
      popular: "Chicken Biryani, Mutton Chukka",
      contactName: "Anjappar",
      contactPhone: "9876543211",
      verified: true,
      rating: 4.3,
    },
    // SHOP 3 - Adyar
    {
      id: 3,
      name: "Annapoorna Home Food",
      type: "Home Food",
      area: "Adyar",
      location: "Gandhi Nagar",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 2000,
      priceType: "monthly",
      meals: "Lunch, Dinner",
      timing: "12 PM - 2 PM, 7:30 PM - 9 PM",
      delivery: true,
      description: "Home cooked food. Pure veg.",
      popular: "Sambar Rice, Curd Rice",
      contactName: "Annapoorna",
      contactPhone: "9876543212",
      verified: true,
      rating: 4.8,
    },
    // SHOP 4 - Anna Nagar
    {
      id: 4,
      name: "Murugan Idli Shop",
      type: "Restaurant",
      area: "Anna Nagar",
      location: "Near Roundtana",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 120,
      priceType: "per meal",
      meals: "Breakfast, Lunch, Dinner",
      timing: "6:30 AM - 11 PM",
      delivery: true,
      description: "Famous for soft idli",
      popular: "Idli, Dosa, Meals",
      contactName: "Murugan",
      contactPhone: "9876543213",
      verified: true,
      rating: 4.4,
    },
    // SHOP 5 - KK Nagar
    {
      id: 5,
      name: "Buhari Hotel",
      type: "Restaurant",
      area: "KK Nagar",
      location: "KK Nagar Bus Stand",
      foodType: "Non-Veg",
      cuisine: "Mughlai",
      price: 180,
      priceType: "per meal",
      meals: "Lunch, Dinner",
      timing: "11 AM - 11 PM",
      delivery: true,
      description: "Old biryani spot. Chicken Biryani ₹180",
      popular: "Chicken Biryani, Grill Chicken",
      contactName: "Buhari",
      contactPhone: "9876543214",
      verified: true,
      rating: 4.2,
    },
    // SHOP 6 - Mylapore
    {
      id: 6,
      name: "Gowri Shankar Mess",
      type: "Mess",
      area: "Mylapore",
      location: "Near Kapaleeshwarar Temple",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 80,
      priceType: "per meal",
      meals: "Lunch, Dinner",
      timing: "12 PM - 3 PM, 7 PM - 9:30 PM",
      delivery: false,
      description: "Unlimited meals ₹80 only",
      popular: "Sambar Rice, Rasam Rice",
      contactName: "Gowri",
      contactPhone: "9876543215",
      verified: false,
      rating: 4.6,
    },
    // SHOP 7 - Guindy
    {
      id: 7,
      name: "Junior Kuppanna",
      type: "Restaurant",
      area: "Guindy",
      location: "Near Guindy Railway Station",
      foodType: "Non-Veg",
      cuisine: "Kongunadu",
      price: 200,
      priceType: "per meal",
      meals: "Lunch, Dinner",
      timing: "11:30 AM - 11 PM",
      delivery: true,
      description: "Nattu Kozhi biryani specialty",
      popular: "Nattu Kozhi Biryani, Mutton Chukka",
      contactName: "Kuppanna",
      contactPhone: "9876543216",
      verified: true,
      rating: 4.3,
    },
    // SHOP 8 - Porur
    {
      id: 8,
      name: "Saravana Bhavan",
      type: "Restaurant",
      area: "Porur",
      location: "Near Ramachandra Hospital",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 150,
      priceType: "per meal",
      meals: "Breakfast, Lunch, Dinner",
      timing: "7 AM - 10:30 PM",
      delivery: true,
      description: "Pure veg chain. Meals at ₹150",
      popular: "Meals, Dosa, Idli",
      contactName: "Saravana",
      contactPhone: "9876543217",
      verified: true,
      rating: 4.1,
    },
    // SHOP 9 - Tambaram
    {
      id: 9,
      name: "Kalyana Bhavan",
      type: "Restaurant",
      area: "Tambaram",
      location: "Near Railway Station",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 100,
      priceType: "per meal",
      meals: "Breakfast, Lunch, Dinner",
      timing: "6:30 AM - 10 PM",
      delivery: true,
      description: "Meals only ₹100. Students favorite",
      popular: "Meals, Poori, Chapati",
      contactName: "KB",
      contactPhone: "9876543218",
      verified: true,
      rating: 4.0,
    },
    // SHOP 10 - Perungudi
    {
      id: 10,
      name: "Geetha Mess",
      type: "Mess",
      area: "Perungudi",
      location: "Near Perungudi Signal, OMR",
      foodType: "Veg",
      cuisine: "South Indian",
      price: 70,
      priceType: "per meal",
      meals: "Lunch, Dinner",
      timing: "12 PM - 3 PM, 7 PM - 9:30 PM",
      delivery: false,
      description: "Unlimited ₹70 for IT crowd",
      popular: "Sambar Rice, Curd Rice, Fry",
      contactName: "Geetha",
      contactPhone: "9876543219",
      verified: false,
      rating: 4.5,
    },
  ];

  // Food types for filter
  const foodTypes = ["Tiffin Service", "Mess", "Restaurant", "Home Food"];

  // Filter food services
  const filteredFood = foodData.filter(food => {
    if (selectedArea !== "all" && food.area !== selectedArea) return false;
    if (selectedType !== "all" && food.type !== selectedType) return false;
    if (selectedFoodType !== "all" && food.foodType !== selectedFoodType) return false;
    
    let price = food.price;
    if (food.priceType === "per meal") price = food.price * 30;
    
    if (price < priceRange[0] || price > priceRange[1]) return false;
    return true;
  });

  const handleContact = (food) => {
    setContactFood(food);
    setShowContactModal(true);
  };

  const formatPrice = (price, type) => {
    if (type === "monthly") return `₹${price}/mo`;
    return `₹${price}/meal`;
  };

  const getTypeColor = (type) => {
    switch(type) {
      case "Tiffin Service": return "bg-blue-100 text-blue-600";
      case "Mess": return "bg-green-100 text-green-600";
      case "Restaurant": return "bg-purple-100 text-purple-600";
      case "Home Food": return "bg-orange-100 text-orange-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedType("all");
    setSelectedFoodType("all");
    setPriceRange([1000, 4000]);
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedArea !== "all") count++;
    if (selectedType !== "all") count++;
    if (selectedFoodType !== "all") count++;
    if (priceRange[0] !== 1000 || priceRange[1] !== 4000) count++;
    return count;
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[150px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[250px] overflow-hidden">
        <img
          src={foodBanner}
          alt="Food Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 to-red-900/90 flex items-center">
          <div className="container mx-auto px-3 sm:px-4">
            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0.5 sm:mb-1">
              <span className="text-yellow-300">10 Food Shops</span> Near You
            </h1>
            <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-200">
              Tiffin • Mess • Restaurant • Home Food
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 md:py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {/* Mobile Filter Toggle */}
          {isMobile && (
            <div className="sticky top-0 z-30 bg-white shadow-md rounded-lg p-2 sm:p-3 mb-1">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-between bg-orange-600 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base sm:text-lg">🔍</span>
                  <span className="font-semibold text-sm sm:text-base">Filter Food</span>
                </span>
                <div className="flex items-center gap-2">
                  {getActiveFiltersCount() > 0 && (
                    <span className="bg-yellow-400 text-orange-900 text-xs font-bold px-2 py-1 rounded-full">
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
                    <span className="bg-orange-100 text-orange-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {selectedArea}
                      <button onClick={() => setSelectedArea("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {selectedFoodType !== "all" && (
                    <span className="bg-orange-100 text-orange-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {selectedFoodType}
                      <button onClick={() => setSelectedFoodType("all")} className="ml-1 font-bold">×</button>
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
              ${isMobile ? 'absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-b-none rounded-t-2xl p-3 sm:p-4' : 'sticky top-20 lg:top-24 p-3 sm:p-4'}
            `}>
              {/* Mobile Header */}
              {isMobile && (
                <div className="flex justify-between items-center mb-2 sm:mb-3 pb-2 border-b">
                  <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                    <span>🔍</span> Filter Food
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
                  <span>🔍</span> Filter
                </h2>
              )}

              {/* Filter Content */}
              <div className="space-y-3 sm:space-y-4">
                {/* Area Filter */}
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="all">All Areas</option>
                  {chennaiAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>

                {/* Type Filter */}
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="all">All Types</option>
                  {foodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                {/* Food Type Filter */}
                <div>
                  <p className="text-[9px] xs:text-[10px] sm:text-xs font-medium mb-1 sm:mb-1.5 text-gray-700">Food Type</p>
                  <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                    <button
                      onClick={() => setSelectedFoodType("all")}
                      className={`px-1 sm:px-2 py-1 sm:py-1.5 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium transition ${
                        selectedFoodType === "all" 
                          ? "bg-orange-600 text-white" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedFoodType("Veg")}
                      className={`px-1 sm:px-2 py-1 sm:py-1.5 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium transition ${
                        selectedFoodType === "Veg" 
                          ? "bg-green-600 text-white" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      🌱 Veg
                    </button>
                    <button
                      onClick={() => setSelectedFoodType("Non-Veg")}
                      className={`px-1 sm:px-2 py-1 sm:py-1.5 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium transition ${
                        selectedFoodType === "Non-Veg" 
                          ? "bg-red-600 text-white" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      🍗 Non-Veg
                    </button>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <p className="text-[9px] xs:text-[10px] sm:text-xs font-medium mb-1 sm:mb-1.5 text-gray-700">
                    Monthly Budget: ₹{priceRange[0]} - ₹{priceRange[1]}
                  </p>
                  <div className="flex flex-col gap-1 sm:gap-2">
                    <input 
                      type="range" 
                      min="1000" 
                      max="4000" 
                      step="500" 
                      value={priceRange[0]} 
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])} 
                      className="w-full h-1 sm:h-1.5"
                    />
                    <input 
                      type="range" 
                      min="1000" 
                      max="4000" 
                      step="500" 
                      value={priceRange[1]} 
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])} 
                      className="w-full h-1 sm:h-1.5"
                    />
                  </div>
                </div>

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
                      className="flex-1 bg-orange-600 text-white py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium hover:bg-orange-700 transition"
                    >
                      Apply ({filteredFood.length})
                    </button>
                  )}
                </div>

                {/* Results Count - Desktop */}
                {!isMobile && (
                  <p className="text-center text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mt-1 sm:mt-2">
                    Found {filteredFood.length} shops
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* EXACTLY 10 FOOD CARDS - Will show all 10 by default */}
          <div className="flex-1">
            {/* Results Summary for Mobile */}
            {isMobile && !isFilterOpen && (
              <div className="bg-white rounded-lg shadow-sm p-2 mb-2 sm:mb-3">
                <p className="text-[10px] xs:text-xs text-gray-600 text-center">
                  <span className="font-semibold text-orange-600">{filteredFood.length}</span> food shops found
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
              {foodData.map((food) => (
                <div key={food.id} className="bg-white rounded-xl shadow hover:shadow-md transition border border-gray-100 p-2 sm:p-3 md:p-4">
                  
                  {/* Shop Name & Verified */}
                  <div className="flex justify-between items-start mb-1 sm:mb-1.5">
                    <h3 className="font-bold text-gray-800 text-[10px] xs:text-xs sm:text-sm truncate max-w-[80%]">
                      {food.name}
                    </h3>
                    {food.verified && (
                      <span className="bg-green-500 text-white text-[6px] xs:text-[7px] sm:text-[8px] px-1 py-0.5 rounded-full">✓</span>
                    )}
                  </div>

                  {/* Type & Rating */}
                  <div className="flex flex-wrap gap-0.5 sm:gap-1 mb-1 sm:mb-1.5">
                    <span className={`text-[6px] xs:text-[7px] sm:text-[8px] px-1 sm:px-1.5 py-0.5 rounded-full ${getTypeColor(food.type)}`}>
                      {food.type}
                    </span>
                    <span className={`text-[6px] xs:text-[7px] sm:text-[8px] px-1 sm:px-1.5 py-0.5 rounded-full ${
                      food.foodType === "Veg" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    }`}>
                      {food.foodType}
                    </span>
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] bg-yellow-100 text-yellow-600 px-1 sm:px-1.5 py-0.5 rounded-full">
                      ⭐ {food.rating}
                    </span>
                  </div>

                  {/* Location */}
                  <p className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-500 mb-1 sm:mb-1.5 truncate">
                    📍 {food.location.length > 25 ? food.location.substring(0, 22) + '...' : food.location}
                  </p>

                  {/* Price & Popular Item */}
                  <div className="flex justify-between items-center mb-1 sm:mb-1.5">
                    <span className="text-xs xs:text-sm sm:text-base md:text-lg font-bold text-orange-600">
                      {formatPrice(food.price, food.priceType)}
                    </span>
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] bg-orange-100 text-orange-600 px-1 sm:px-1.5 py-0.5 rounded-full truncate max-w-[50%]">
                      {food.popular.split(',')[0]}
                    </span>
                  </div>

                  {/* Quick Info */}
                  <div className="flex items-center gap-1 sm:gap-1.5 text-[6px] xs:text-[7px] sm:text-[8px] text-gray-500 mb-1 sm:mb-1.5 flex-wrap">
                    <span>⏰ {food.meals}</span>
                    {food.delivery && <span className="text-green-600">🚚 Free</span>}
                  </div>

                  {/* Description - Hide on very small screens */}
                  <p className="hidden xs:block text-[7px] xs:text-[8px] sm:text-[9px] text-gray-600 mb-1.5 sm:mb-2 line-clamp-1">
                    {food.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-1 sm:gap-1.5">
                    <button 
                      onClick={() => setSelectedFood(food)} 
                      className="flex-1 text-[7px] xs:text-[8px] sm:text-[9px] border border-orange-600 text-orange-600 py-1 sm:py-1.5 rounded hover:bg-orange-50 transition"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => handleContact(food)} 
                      className="flex-1 text-[7px] xs:text-[8px] sm:text-[9px] bg-orange-600 text-white py-1 sm:py-1.5 rounded hover:bg-orange-700 transition"
                    >
                      Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Details Modal - Mobile Optimized */}
      {selectedFood && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-3 sm:p-4 md:p-5">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-2 sm:mb-3 sticky top-0 bg-white py-1 border-b">
                <h3 className="text-sm sm:text-base md:text-lg font-bold">{selectedFood.name}</h3>
                <button onClick={() => setSelectedFood(null)} className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs">
                  ✕
                </button>
              </div>

              <div className="space-y-1.5 sm:space-y-2 text-[10px] xs:text-xs sm:text-sm mb-3 sm:mb-4">
                <p><span className="font-semibold">📍</span> {selectedFood.location}</p>
                <p><span className="font-semibold">🍽️</span> {selectedFood.cuisine} • {selectedFood.meals}</p>
                <p><span className="font-semibold">⏰</span> {selectedFood.timing}</p>
                <p><span className="font-semibold">💰</span> <span className="text-orange-600 font-bold">{formatPrice(selectedFood.price, selectedFood.priceType)}</span></p>
                <p><span className="font-semibold">📝</span> {selectedFood.description}</p>
                <p><span className="font-semibold">🔥 Popular:</span> {selectedFood.popular}</p>
              </div>

              <div className="bg-green-50 p-2 sm:p-3 rounded-lg mb-2 sm:mb-3">
                <p className="font-semibold text-[10px] xs:text-xs sm:text-sm mb-1">📞 Contact</p>
                <p className="font-bold text-green-600 text-xs sm:text-sm">{selectedFood.contactPhone}</p>
                <p className="text-[8px] xs:text-[9px] sm:text-xs text-gray-600">{selectedFood.contactName}</p>
              </div>

              <div className="flex gap-1.5 sm:gap-2">
                <a 
                  href={`tel:${selectedFood.contactPhone}`} 
                  className="flex-1 bg-green-600 text-white text-center py-2 sm:py-2.5 rounded-lg font-medium text-[9px] xs:text-[10px] sm:text-sm hover:bg-green-700 transition"
                >
                  📞 Call Now
                </a>
                <button 
                  onClick={() => {
                    setSelectedFood(null);
                    handleContact(selectedFood);
                  }}
                  className="flex-1 bg-blue-600 text-white text-center py-2 sm:py-2.5 rounded-lg font-medium text-[9px] xs:text-[10px] sm:text-sm hover:bg-blue-700 transition"
                >
                  📋 Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactFood && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-sm w-full p-3 sm:p-4 md:p-5">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-xs sm:text-sm md:text-base">{contactFood.name}</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs"
              >
                ✕
              </button>
            </div>

            <div className="bg-green-50 p-2 sm:p-3 rounded-lg mb-2 sm:mb-3 text-center">
              <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mb-0.5">Call to Order</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600">{contactFood.contactPhone}</p>
              <p className="text-[8px] xs:text-[9px] sm:text-xs text-gray-500 mt-0.5">
                {contactFood.area} • {formatPrice(contactFood.price, contactFood.priceType)}
              </p>
            </div>

            <div className="flex gap-1.5 sm:gap-2">
              <a 
                href={`tel:${contactFood.contactPhone}`} 
                className="flex-1 bg-green-600 text-white py-2 sm:py-2.5 rounded-lg text-center text-[9px] xs:text-[10px] sm:text-sm hover:bg-green-700 transition"
              >
                📞 Call
              </a>
              <button 
                onClick={() => setShowContactModal(false)} 
                className="flex-1 border border-gray-300 py-2 sm:py-2.5 rounded-lg text-[9px] xs:text-[10px] sm:text-sm hover:bg-gray-50 transition"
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

export default Food;