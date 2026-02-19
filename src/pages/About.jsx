import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import aboutBanner from "../assets/images/homebann.png";

const About = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("story");

  // Stats counter animation
  const [stats, setStats] = useState({
    users: 0,
    areas: 0,
    rooms: 0,
    jobs: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        users: 5000,
        areas: 25,
        rooms: 1000,
        jobs: 200
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const stats_data = [
    { icon: "👥", value: stats.users, label: "Users", suffix: "+" },
    { icon: "📍", value: stats.areas, label: "Areas", suffix: "+" },
    { icon: "🏢", value: stats.rooms, label: "Rooms", suffix: "+" },
    { icon: "💼", value: stats.jobs, label: "Jobs", suffix: "+" },
  ];

  const features = [
    {
      icon: "🏠",
      title: "Room Finding",
      description: "Verified rooms and PGs across Chennai",
      color: "bg-blue-100",
      textColor: "text-blue-600"
    },
    {
      icon: "💼",
      title: "Job Assistance",
      description: "Part-time and full-time jobs for newcomers",
      color: "bg-green-100",
      textColor: "text-green-600"
    },
    {
      icon: "🍛",
      title: "Food Guide",
      description: "Tiffin services, mess, local restaurants",
      color: "bg-orange-100",
      textColor: "text-orange-600"
    },
    {
      icon: "🚌",
      title: "Travel Help",
      description: "Metro, bus routes & auto fare guides",
      color: "bg-purple-100",
      textColor: "text-purple-600"
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description: "Clinics, hospitals & emergency contacts",
      color: "bg-red-100",
      textColor: "text-red-600"
    },
    {
      icon: "💰",
      title: "Budget Tips",
      description: "Money-saving tips for city life",
      color: "bg-yellow-100",
      textColor: "text-yellow-600"
    }
  ];

  const teamMembers = [
    {
      name: "Rajan",
      role: "Founder",
      experience: "10+ years",
      image: "👨‍💼",
      description: "Helped 1000+ newcomers",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Priya",
      role: "Community Manager",
      experience: "5+ years",
      image: "👩‍💼",
      description: "PG & hostel expert",
      color: "from-green-500 to-green-600"
    },
    {
      name: "Kumar",
      role: "Job Coordinator",
      experience: "8+ years",
      image: "👨‍💻",
      description: "Connected 500+ with jobs",
      color: "from-purple-500 to-purple-600"
    },
    {
      name: "Selvi",
      role: "Travel Expert",
      experience: "6+ years",
      image: "👩‍🏫",
      description: "Transport specialist",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const milestones = [
    { year: "2020", event: "V2C Started", icon: "📱" },
    { year: "2021", event: "1000+ Users", icon: "🎉" },
    { year: "2022", event: "Website Launched", icon: "🌐" },
    { year: "2023", event: "5000+ Users", icon: "🚀" },
    { year: "2024", event: "25+ Areas", icon: "📍" },
    { year: "2025", event: "100+ Partners", icon: "🤝" },
  ];

  const whyChooseUs = [
    {
      icon: "✅",
      title: "100% Verified",
      description: "All listings verified",
      bgColor: "bg-green-50",
    },
    {
      icon: "🆓",
      title: "Completely Free",
      description: "No charges ever",
      bgColor: "bg-blue-50",
    },
    {
      icon: "🤝",
      title: "Local Support",
      description: "Tamil, English, Hindi",
      bgColor: "bg-purple-50",
    },
    {
      icon: "⚡",
      title: "Quick Response",
      description: "Reply within 24hrs",
      bgColor: "bg-orange-50",
    }
  ];

  const testimonials = [
    {
      name: "Murali",
      from: "Trichy",
      text: "Found job & room in 3 days!",
      rating: 5,
      image: "👨‍💻"
    },
    {
      name: "Lakshmi",
      from: "Madurai",
      text: "Safe ladies PG near college",
      rating: 5,
      image: "👩‍🎓"
    },
    {
      name: "Suresh",
      from: "Vellore",
      text: "Learned all bus routes",
      rating: 5,
      image: "👨‍🔧"
    }
  ];

  const partners = [
    { name: "PGs", icon: "🏘️", count: "50+" },
    { name: "Food", icon: "🍽️", count: "30+" },
    { name: "Jobs", icon: "💼", count: "25+" },
    { name: "Hospitals", icon: "🏥", count: "15+" },
    { name: "Travel", icon: "🚌", count: "20+" },
    { name: "Colleges", icon: "📚", count: "40+" }
  ];

  const faqs = [
    {
      q: "Is V2C free?",
      a: "Yes! 100% free for all users."
    },
    {
      q: "How to find a room?",
      a: "Go to Rooms section, select area & budget."
    },
    {
      q: "Jobs available?",
      a: "Yes, part-time & full-time jobs."
    },
    {
      q: "Safe for girls?",
      a: "Yes, ladies PGs with safety features."
    }
  ];

  return (
    <div className="w-full font-sans bg-white">
      {/* ===== HERO BANNER - Mobile Optimized ===== */}
      <div className="relative w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[600px] overflow-hidden">
        <img
          src={aboutBanner}
          alt="Chennai City"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-purple-900/95">
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="max-w-3xl text-white">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm mb-3 sm:mb-4">
                <span className="text-blue-200">Home</span>
                <span className="text-blue-200">›</span>
                <span className="text-white font-semibold">About</span>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6">
                From <span className="text-yellow-300">Village</span>
                <br />to <span className="text-blue-300">Chennai</span>
              </h1>
              
              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-200 mb-4 sm:mb-6 md:mb-8 max-w-2xl">
                Your trusted companion for surviving and thriving in the city.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
                <button
                  onClick={() => navigate("/survival-guide")}
                  className="px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-yellow-500 text-gray-900 rounded-lg font-bold text-xs sm:text-sm md:text-base hover:bg-yellow-400 transition transform hover:scale-105 shadow-xl"
                >
                  Explore Guide →
                </button>
                <button
                  onClick={() => navigate("/contact")}
                  className="px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-white/20 backdrop-blur-sm text-white rounded-lg font-bold text-xs sm:text-sm md:text-base hover:bg-white/30 transition border border-white/30"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== STATS SECTION - Mobile Optimized ===== */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {stats_data.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2">{stat.icon}</div>
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-0.5 sm:mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TABBED CONTENT - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Tab Buttons */}
          <div className="flex justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            {["story", "mission", "vision"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 lg:py-3 rounded-lg font-semibold text-xs sm:text-sm md:text-base capitalize transition-all ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === "story" && (
              <div className="text-center animate-fadeIn px-2 sm:px-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 text-gray-800">
                  Our <span className="text-blue-600">Story</span>
                </h2>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 mb-3 sm:mb-4">
                  In 2020, our founder Rajan moved to Chennai from a small village in Trichy. 
                  He struggled to find a room, job, and even basic food for 15 days.
                </p>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600">
                  Today, V2C has helped over 5000+ people from villages across Tamil Nadu.
                </p>
              </div>
            )}

            {activeTab === "mission" && (
              <div className="text-center animate-fadeIn px-2 sm:px-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 text-gray-800">
                  Our <span className="text-blue-600">Mission</span>
                </h2>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 mb-3 sm:mb-4">
                  To make every newcomer feel at home in Chennai by providing reliable information.
                </p>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600">
                  We aim to reduce the struggle of village-to-city migration.
                </p>
              </div>
            )}

            {activeTab === "vision" && (
              <div className="text-center animate-fadeIn px-2 sm:px-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 text-gray-800">
                  Our <span className="text-blue-600">Vision</span>
                </h2>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 mb-3 sm:mb-4">
                  To become India's largest community-driven platform for rural-to-urban migrants.
                </p>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600">
                  Expanding to Bangalore, Hyderabad, Mumbai and Delhi by 2030.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== MILESTONES - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              Our <span className="text-blue-600">Journey</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-4">
              From WhatsApp group to helping thousands
            </p>
          </div>

          <div className="max-w-4xl mx-auto px-2 sm:px-4">
            {milestones.map((item, index) => (
              <div key={index} className="flex items-start gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-5 md:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-blue-100 rounded-full flex items-center justify-center text-lg sm:text-xl md:text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-1 sm:mb-2">
                    <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-blue-600">{item.year}</span>
                    <div className="h-1 sm:h-1.5 md:h-2 flex-1 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${(index + 1) * 16}%` }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              What <span className="text-blue-600">We Offer</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">Complete solutions for your Chennai survival</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-md hover:shadow-xl transition border border-gray-100 group"
              >
                <div className={`${feature.color} w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center text-2xl sm:text-3xl mb-3 sm:mb-4 group-hover:scale-110 transition`}>
                  {feature.icon}
                </div>
                <h3 className={`text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2 ${feature.textColor}`}>
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 text-white">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
              Why <span className="text-yellow-300">Choose Us</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-blue-100">We're different because we care</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 text-center text-white border border-white/20 hover:bg-white/20 transition"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl mb-2">{item.icon}</div>
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold mb-1">{item.title}</h3>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-blue-100">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              Our <span className="text-blue-600">Team</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">Real people who understand your struggles</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 text-center hover:shadow-xl transition group"
              >
                <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-2 sm:mb-3 md:mb-4 rounded-full bg-gradient-to-r ${member.color} flex items-center justify-center text-2xl sm:text-3xl md:text-4xl text-white group-hover:scale-110 transition`}>
                  {member.image}
                </div>
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800">{member.name}</h3>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-blue-600 font-semibold mb-1">{member.role}</p>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-gray-500 mb-1">{member.experience}</p>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              User <span className="text-blue-600">Stories</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">Real stories from people like you</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {testimonials.map((test, index) => (
              <div key={index} className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-md hover:shadow-xl transition">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="text-2xl sm:text-3xl md:text-4xl">{test.image}</div>
                  <div>
                    <h4 className="text-xs sm:text-sm md:text-base font-bold text-gray-800">{test.name}</h4>
                    <p className="text-[8px] sm:text-[10px] md:text-xs text-gray-500">{test.from}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">"{test.text}"</p>
                <div className="flex text-yellow-400 text-sm sm:text-base md:text-lg">
                  {"★".repeat(test.rating)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PARTNERS - Mobile Optimized ===== */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              Our <span className="text-blue-600">Partners</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">Trusted by local businesses</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="text-center p-2 sm:p-3 md:p-4 bg-gray-50 rounded-lg sm:rounded-xl hover:shadow-md transition"
              >
                <div className="text-xl sm:text-2xl md:text-3xl mb-1">{partner.icon}</div>
                <div className="text-[8px] sm:text-[10px] md:text-xs font-semibold text-gray-800">{partner.name}</div>
                <div className="text-[6px] sm:text-[8px] md:text-[10px] text-blue-600">{partner.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              <span className="text-blue-600">FAQ</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">Common questions</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 px-2 sm:px-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-md hover:shadow-lg transition">
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-800 mb-1 sm:mb-2 flex items-center gap-1 sm:gap-2">
                  <span className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[8px] sm:text-[10px] md:text-xs">
                    Q
                  </span>
                  {faq.q}
                </h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 ml-5 sm:ml-6 md:ml-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION - Mobile Optimized ===== */}
      <section className="py-10 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
            Ready to Start?
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 sm:mb-5 md:mb-6 lg:mb-8 text-blue-100 max-w-2xl mx-auto px-4">
            Join 5000+ villagers who found their home in Chennai
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center">
            <button
              onClick={() => navigate("/survival-guide")}
              className="px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-yellow-500 text-gray-900 rounded-lg font-bold text-xs sm:text-sm md:text-base hover:bg-yellow-400 transition transform hover:scale-105 shadow-xl"
            >
              Explore Guide →
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 bg-white/20 backdrop-blur-sm text-white rounded-lg font-bold text-xs sm:text-sm md:text-base hover:bg-white/30 transition border border-white/30"
            >
              Contact Team
            </button>
          </div>
        </div>
      </section>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default About;