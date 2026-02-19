import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import banner from "../assets/images/homebann.png";


const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [stats, setStats] = useState({
    rooms: 0,
    jobs: 0,
    users: 0,
    areas: 0
  });

  // Animate stats on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        rooms: 500,
        jobs: 200,
        users: 5000,
        areas: 25
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Search suggestions based on input
  useEffect(() => {
    if (searchTerm.length > 0) {
      const allSuggestions = [
        { term: "rooms", path: "/rooms", icon: "🏢", category: "Rooms" },
        { term: "apartment", path: "/rooms", icon: "🏢", category: "Rooms" },
        { term: "flat", path: "/rooms", icon: "🏢", category: "Rooms" },
        { term: "pg", path: "/pg", icon: "🏘️", category: "PG" },
        { term: "hostel", path: "/pg", icon: "🏘️", category: "PG" },
        { term: "job", path: "/jobs", icon: "💼", category: "Jobs" },
        { term: "part-time", path: "/jobs", icon: "💼", category: "Jobs" },
        { term: "work", path: "/jobs", icon: "💼", category: "Jobs" },
        { term: "food", path: "/food", icon: "🍽️", category: "Food" },
        { term: "tiffin", path: "/food", icon: "🍽️", category: "Food" },
        { term: "mess", path: "/food", icon: "🍽️", category: "Food" },
        { term: "restaurant", path: "/food", icon: "🍽️", category: "Food" },
        { term: "travel", path: "/travel", icon: "🚌", category: "Travel" },
        { term: "bus", path: "/travel", icon: "🚌", category: "Travel" },
        { term: "metro", path: "/travel", icon: "🚌", category: "Travel" },
        { term: "route", path: "/travel", icon: "🚌", category: "Travel" },
        { term: "health", path: "/healthcare", icon: "🏥", category: "Healthcare" },
        { term: "hospital", path: "/healthcare", icon: "🏥", category: "Healthcare" },
        { term: "clinic", path: "/healthcare", icon: "🏥", category: "Healthcare" },
        { term: "medical", path: "/healthcare", icon: "🏥", category: "Healthcare" },
        { term: "pharmacy", path: "/healthcare", icon: "🏥", category: "Healthcare" }
      ];
      
      const filtered = allSuggestions.filter(s => 
        s.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchSuggestions(filtered.slice(0, 5));
    } else {
      setSearchSuggestions([]);
    }
  }, [searchTerm]);

  // Handle search
  const handleSearch = (path) => {
    if (path) {
      navigate(path);
    } else if (searchTerm) {
      // Default search logic
      const term = searchTerm.toLowerCase();
      if (term.includes("room") || term.includes("apartment") || term.includes("flat")) {
        navigate("/rooms");
      } else if (term.includes("pg") || term.includes("hostel")) {
        navigate("/pg");
      } else if (term.includes("job") || term.includes("work") || term.includes("part")) {
        navigate("/jobs");
      } else if (term.includes("food") || term.includes("tiffin") || term.includes("mess") || term.includes("restaurant")) {
        navigate("/food");
      } else if (term.includes("travel") || term.includes("bus") || term.includes("metro") || term.includes("route")) {
        navigate("/travel");
      } else if (term.includes("health") || term.includes("hospital") || term.includes("clinic") || term.includes("medical")) {
        navigate("/healthcare");
      } else {
        alert("Please search for: Rooms, PG, Jobs, Food, Travel, or Healthcare");
      }
    }
    setSearchSuggestions([]);
    setSearchTerm("");
  };

  // Categories Data
  const categories = [
    {
      icon: "🏢",
      title: "Rooms",
      fullTitle: "Rooms & Apartments",
      description: "Find verified rooms near you",
      gradient: "from-blue-500 to-blue-600",
      lightBg: "bg-blue-50",
      link: "/rooms",
      features: ["Fully furnished", "Near metro", "Bachelor friendly"]
    },
    {
      icon: "🏘️",
      title: "PG",
      fullTitle: "PG / Hostels",
      description: "Safe PGs with food & WiFi",
      gradient: "from-green-500 to-green-600",
      lightBg: "bg-green-50",
      link: "/pg",
      features: ["Meals included", "Weekly stays", "Ladies only"]
    },
    {
      icon: "💼",
      title: "Jobs",
      fullTitle: "Part-time Jobs",
      description: "Immediate openings",
      gradient: "from-purple-500 to-purple-600",
      lightBg: "bg-purple-50",
      link: "/jobs",
      features: ["Flexible hours", "Weekly pay", "No experience"]
    },
    {
      icon: "🍽️",
      title: "Food",
      fullTitle: "Food Services",
      description: "Tiffin services & mess",
      gradient: "from-orange-500 to-orange-600",
      lightBg: "bg-orange-50",
      link: "/food",
      features: ["Monthly mess", "Home delivery", "Veg/Non-veg"]
    },
    {
      icon: "🚌",
      title: "Travel",
      fullTitle: "Travel Routes",
      description: "Bus, metro & auto guide",
      gradient: "from-red-500 to-red-600",
      lightBg: "bg-red-50",
      link: "/travel",
      features: ["Metro routes", "Bus numbers", "Auto fare"]
    },
    {
      icon: "🏥",
      title: "Health",
      fullTitle: "Healthcare",
      description: "Clinics & medical stores",
      gradient: "from-teal-500 to-teal-600",
      lightBg: "bg-teal-50",
      link: "/healthcare",
      features: ["24/7 pharmacy", "Emergency care", "Free checkup"]
    }
  ];

  // Popular Quick Actions
  const quickActions = [
    { name: "Rooms", icon: "🏢", path: "/rooms", color: "bg-blue-500" },
    { name: "PG", icon: "🏘️", path: "/pg", color: "bg-green-500" },
    { name: "Jobs", icon: "💼", path: "/jobs", color: "bg-purple-500" },
    { name: "Food", icon: "🍽️", path: "/food", color: "bg-orange-500" },
    { name: "Travel", icon: "🚌", path: "/travel", color: "bg-red-500" },
    { name: "Health", icon: "🏥", path: "/healthcare", color: "bg-teal-500" }
  ];

  // Popular Areas Data
  const popularAreas = [
    { name: "T. Nagar", type: "Shopping", rooms: "200+", icon: "🛍️", color: "bg-blue-500" },
    { name: "Velachery", type: "IT Hub", rooms: "300+", icon: "💻", color: "bg-green-500" },
    { name: "Adyar", type: "Education", rooms: "150+", icon: "📚", color: "bg-purple-500" },
    { name: "Porur", type: "Medical", rooms: "120+", icon: "🏥", color: "bg-orange-500" },
    { name: "Guindy", type: "Industrial", rooms: "180+", icon: "🏭", color: "bg-red-500" },
    { name: "Tambaram", type: "Affordable", rooms: "250+", icon: "🏘️", color: "bg-teal-500" }
  ];

  // Testimonials Data
  const testimonials = [
    {
      name: "Ramesh K",
      role: "Software Engineer",
      text: "Found PG in Velachery within 2 days!",
      rating: 5
    },
    {
      name: "Priya S",
      role: "College Student",
      text: "Safe ladies PG with good food",
      rating: 5
    },
    {
      name: "Arjun M",
      role: "Delivery Partner",
      text: "Got job & learned bus routes",
      rating: 5
    }
  ];

  // Quick Tips Data
  const quickTips = [
    {
      icon: "💰",
      title: "Save Money",
      bg: "bg-emerald-50",
      tips: ["Use local buses", "Share rooms", "Cook at home"]
    },
    {
      icon: "🚇",
      title: "Travel Smart",
      bg: "bg-sky-50",
      tips: ["Get Metro Card", "Share autos", "Use MTC buses"]
    },
    {
      icon: "🍛",
      title: "Food Guide",
      bg: "bg-amber-50",
      tips: ["Tiffin @ ₹50", "Local mess", "Sunday specials"]
    },
    {
      icon: "🏥",
      title: "Stay Healthy",
      bg: "bg-rose-50",
      tips: ["Govt hospitals", "Medical stores", "Filtered water"]
    }
  ];

  // Emergency Contacts
  const emergencyContacts = [
    { name: "Police", number: "100", icon: "🚔" },
    { name: "Ambulance", number: "108", icon: "🚑" },
    { name: "Women", number: "1091", icon: "👩" },
    { name: "Railway", number: "139", icon: "🚂" }
  ];

  return (
    <div className="w-full font-sans bg-white">
      {/* ===== HERO SECTION - Mobile Optimized ===== */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={banner} alt="Chennai" className="w-full h-full object-cover scale-105 animate-slowZoom" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-purple-900/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-3 text-white">
              Survive & Thrive in
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 text-2xl sm:text-3xl md:text-4xl lg:text-6xl mt-2">
                Chennai!
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 text-gray-200 max-w-2xl mx-auto px-2">
              Your complete guide from finding rooms to settling down
            </p>
            
            {/* Search Bar with Suggestions */}
            <div className="max-w-2xl mx-auto px-2 relative">
              <div className="bg-white rounded-xl sm:rounded-2xl p-1 sm:p-2 flex flex-col sm:flex-row gap-1 sm:gap-2 shadow-2xl">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Search rooms, pg, jobs, food..."
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-gray-800 rounded-lg sm:rounded-xl focus:outline-none text-sm sm:text-base"
                  />
                  
                  {/* Search Suggestions Dropdown */}
                  {searchSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                      {searchSuggestions.map((s, index) => (
                        <button
                          key={index}
                          onClick={() => handleSearch(s.path)}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 flex items-center gap-3 border-b last:border-0"
                        >
                          <span className="text-xl">{s.icon}</span>
                          <div>
                            <p className="font-medium text-gray-800">{s.category}</p>
                            <p className="text-xs text-gray-500">{s.term}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => handleSearch()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl hover:shadow-lg transition-all font-semibold text-sm sm:text-base whitespace-nowrap"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Quick Action Buttons - Mobile Friendly */}
            <div className="mt-6 sm:mt-8 grid grid-cols-3 md:grid-cols-6 gap-2 px-2">
              {quickActions.map((action) => (
                <button
                  key={action.name}
                  onClick={() => navigate(action.path)}
                  className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 hover:bg-white/20 transition border border-white/20"
                >
                  <div className="text-xl sm:text-2xl mb-1">{action.icon}</div>
                  <div className="text-[10px] sm:text-xs text-white font-medium">{action.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Counter - Mobile Optimized */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent pt-12 sm:pt-20 pb-4 sm:pb-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 max-w-4xl mx-auto">
              <div className="text-center text-white">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">{stats.rooms}+</div>
                <div className="text-[10px] sm:text-xs md:text-sm opacity-80">Rooms</div>
              </div>
              <div className="text-center text-white">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">{stats.jobs}+</div>
                <div className="text-[10px] sm:text-xs md:text-sm opacity-80">Jobs</div>
              </div>
              <div className="text-center text-white">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">{stats.users}+</div>
                <div className="text-[10px] sm:text-xs md:text-sm opacity-80">Users</div>
              </div>
              <div className="text-center text-white">
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">{stats.areas}</div>
                <div className="text-[10px] sm:text-xs md:text-sm opacity-80">Areas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== POPULAR AREAS - Mobile Optimized ===== */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-800">
              Popular <span className="text-blue-600">Areas</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Most searched localities by newcomers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {popularAreas.map((area) => (
              <div
                key={area.name}
                className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center shadow-sm hover:shadow-xl transition cursor-pointer group border border-gray-100"
                onClick={() => navigate(`/rooms?area=${area.name}`)}
              >
                <div className={`${area.color} w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-full flex items-center justify-center text-white text-xl sm:text-2xl mb-2 group-hover:scale-110 transition`}>
                  {area.icon}
                </div>
                <h3 className="font-bold text-sm sm:text-base text-gray-800">{area.name}</h3>
                <p className="text-[10px] sm:text-xs text-gray-500 mb-1">{area.type}</p>
                <p className="text-[10px] sm:text-xs text-blue-600 font-semibold">{area.rooms} rooms</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES - Mobile Optimized ===== */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-800">
              Everything You <span className="text-blue-600">Need</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Complete survival resources for newcomers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="group bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition p-4 sm:p-6 cursor-pointer border border-gray-100"
                onClick={() => navigate(cat.link)}
              >
                <div className={`${cat.lightBg} w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4 group-hover:scale-110 transition`}>
                  {cat.icon}
                </div>
                
                <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 bg-gradient-to-r ${cat.gradient} bg-clip-text text-transparent`}>
                  {cat.fullTitle}
                </h3>
                
                <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">{cat.description}</p>
                
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                  {cat.features.slice(0, 2).map((feature) => (
                    <span key={feature} className={`px-2 sm:px-3 py-0.5 sm:py-1 ${cat.lightBg} rounded-full text-[8px] sm:text-xs text-gray-700`}>
                      {feature}
                    </span>
                  ))}
                  <span className="text-[8px] sm:text-xs text-gray-400">+more</span>
                </div>
                
                <div className={`flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-semibold bg-gradient-to-r ${cat.gradient} bg-clip-text text-transparent group-hover:gap-2 sm:group-hover:gap-3 transition-all`}>
                  Explore Now →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUICK TIPS - Mobile Optimized ===== */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-800">
              Quick <span className="text-blue-600">Tips</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600">Essential advice for your first month</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {quickTips.map((tip) => (
              <div key={tip.title} className={`${tip.bg} rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition`}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4">
                  {tip.icon}
                </div>
                
                <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 text-gray-800">{tip.title}</h3>
                
                <ul className="space-y-1 sm:space-y-2">
                  {tip.tips.map((item) => (
                    <li key={item} className="text-xs sm:text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-blue-600 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS - Mobile Optimized ===== */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Success Stories</h2>
            <p className="text-sm sm:text-base text-blue-100">Join 5000+ happy newcomers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white border border-white/20 hover:bg-white/20 transition">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="text-2xl sm:text-3xl">⭐</div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">{t.name}</h4>
                    <p className="text-[10px] sm:text-xs text-blue-200">{t.role}</p>
                  </div>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-100 mb-3 sm:mb-4">"{t.text}"</p>
                
                <div className="flex text-yellow-300 text-sm sm:text-base">
                  {"★".repeat(t.rating)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY CONTACTS - Mobile Optimized ===== */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-red-100">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="text-3xl sm:text-4xl">🚨</div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-red-600">Emergency</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Save these numbers</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 w-full lg:w-auto">
                {emergencyContacts.map((contact) => (
                  <div key={contact.name} className="text-center bg-white rounded-lg sm:rounded-xl p-2 sm:p-3 shadow-sm">
                    <div className="text-xl sm:text-2xl mb-1">{contact.icon}</div>
                    <div className="text-[8px] sm:text-xs text-gray-500">{contact.name}</div>
                    <div className="font-bold text-red-600 text-xs sm:text-sm">{contact.number}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION - Mobile Optimized ===== */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Ready to Start?</h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 text-blue-100 px-4">
            Join thousands of successful newcomers in Chennai
          </p>
          <button
            onClick={() => navigate("/register")}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 rounded-xl font-bold hover:shadow-xl transition transform hover:scale-105 text-sm sm:text-base"
          >
            Get Started →
          </button>
        </div>
      </section>

      {/* ===== FOOTER - Mobile Optimized ===== */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                V2C
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">Your complete guide to surviving in Chennai</p>
              <div className="flex space-x-3">
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition text-sm sm:text-base">📘</a>
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition text-sm sm:text-base">📷</a>
                <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition text-sm sm:text-base">🐦</a>
              </div>
            </div>

            <div>
              <h5 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h5>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Categories</h5>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Rooms</a></li>
                <li><a href="#" className="hover:text-white transition">Jobs</a></li>
                <li><a href="#" className="hover:text-white transition">Food</a></li>
                <li><a href="#" className="hover:text-white transition">Travel</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Download</h5>
              <div className="space-y-2">
                <button className="w-full bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-3 flex items-center gap-2 sm:gap-3 hover:bg-gray-700 transition">
                  <span className="text-xl sm:text-2xl">📱</span>
                  <div className="text-left">
                    <div className="text-[8px] sm:text-xs">Download on</div>
                    <div className="text-xs sm:text-sm font-semibold">App Store</div>
                  </div>
                </button>
                <button className="w-full bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-3 flex items-center gap-2 sm:gap-3 hover:bg-gray-700 transition">
                  <span className="text-xl sm:text-2xl">🤖</span>
                  <div className="text-left">
                    <div className="text-[8px] sm:text-xs">Get it on</div>
                    <div className="text-xs sm:text-sm font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400">
            <p className="text-xs sm:text-sm">© 2026 V2C Survival Guide. Made with ❤️ for Chennai newcomers</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slowZoom {
          animation: slowZoom 10s ease-out forwards;
        }
      `}</style>

     
    </div>


  );
};

export default Home;