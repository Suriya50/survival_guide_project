import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import healthcareBanner from "../assets/images/homebann.png";

const Healthcare = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedService, setSelectedService] = useState("all");
  const [selectedHealthcare, setSelectedHealthcare] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactHealthcare, setContactHealthcare] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickFilter, setQuickFilter] = useState("all");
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
    "Chromepet", "Pallavaram", "Ambattur"
  ];

  // 10 Healthcare Services Data
  const healthcareData = [
    // 1. Multi-Speciality Hospital
    {
      id: 1,
      name: "Apollo Hospital",
      type: "Multi-Speciality Hospital",
      area: "Guindy",
      location: "Greams Road, Near Guindy Signal",
      serviceType: "Hospital",
      services: ["24/7 Emergency", "General Medicine", "Surgery", "Cardiology", "Ortho"],
      timing: "24 hours",
      emergency: true,
      ambulance: true,
      doctors: "All specialists available",
      description: "One of the best hospitals in Chennai. All facilities available.",
      consultationFee: "₹500-800",
      contactName: "Apollo Emergency",
      contactPhone: "1860-500-1066",
      verified: true,
      rating: 4.5,
      established: "1983",
      freeTreatment: false,
    },
    // 2. Government Hospital
    {
      id: 2,
      name: "Government General Hospital",
      type: "Government Hospital",
      area: "Central",
      location: "Near Chennai Central, Park Town",
      serviceType: "Hospital",
      services: ["Free Treatment", "Emergency", "Pharmacy", "All Departments"],
      timing: "24 hours",
      emergency: true,
      ambulance: true,
      doctors: "All government doctors",
      description: "Government hospital with free treatment for all. Very cheap.",
      consultationFee: "Free / ₹10",
      contactName: "GH Enquiry",
      contactPhone: "044-25305000",
      verified: true,
      rating: 4.0,
      established: "1664",
      freeTreatment: true,
    },
    // 3. 24/7 Pharmacy
    {
      id: 3,
      name: "Apollo Pharmacy",
      type: "Medical Shop",
      area: "Velachery",
      location: "Vijaya Nagar, Near Metro Station",
      serviceType: "Pharmacy",
      services: ["24/7 Open", "All Medicines", "Home Delivery", "Health Products"],
      timing: "24 hours",
      emergency: true,
      ambulance: false,
      doctors: "Pharmacist available",
      description: "24/7 pharmacy with all medicines available. Delivery also.",
      consultationFee: "Medicine cost only",
      contactName: "Apollo Pharmacy",
      contactPhone: "98765 43210",
      verified: true,
      rating: 4.3,
      established: "2010",
      freeTreatment: false,
    },
    // 4. Eye Hospital
    {
      id: 4,
      name: "Sankara Nethralaya",
      type: "Eye Hospital",
      area: "Nungambakkam",
      location: "College Road, Nungambakkam",
      serviceType: "Speciality Clinic",
      services: ["Eye Checkup", "Cataract Surgery", "Glasses", "Lasik"],
      timing: "8 AM - 8 PM",
      emergency: true,
      ambulance: false,
      doctors: "Eye specialists",
      description: "Famous eye hospital. Affordable treatment.",
      consultationFee: "₹300-500",
      contactName: "Sankara Nethralaya",
      contactPhone: "044-28271616",
      verified: true,
      rating: 4.7,
      established: "1978",
      freeTreatment: false,
    },
    // 5. Dental Clinic
    {
      id: 5,
      name: "Dr. Smile Dental Clinic",
      type: "Dental Clinic",
      area: "Anna Nagar",
      location: "Anna Nagar East, Near Roundtana",
      serviceType: "Clinic",
      services: ["Scaling", "Filling", "Root Canal", "Braces", "Teeth Whitening"],
      timing: "10 AM - 8 PM",
      emergency: false,
      ambulance: false,
      doctors: "Dr. Kumar (Dentist)",
      description: "Affordable dental treatment. All dental problems solved.",
      consultationFee: "₹200-300",
      contactName: "Dr. Kumar",
      contactPhone: "98765 43211",
      verified: true,
      rating: 4.4,
      established: "2015",
      freeTreatment: false,
    },
    // 6. Children's Hospital
    {
      id: 6,
      name: "Kanchi Kamakoti Child Hospital",
      type: "Children Hospital",
      area: "Nungambakkam",
      location: "Nungambakkam High Road",
      serviceType: "Hospital",
      services: ["Pediatrics", "Vaccination", "Child Emergency", "NICU"],
      timing: "24 hours",
      emergency: true,
      ambulance: true,
      doctors: "Child specialists",
      description: "Best hospital for children. Vaccination available.",
      consultationFee: "₹400-600",
      contactName: "KK Child Hospital",
      contactPhone: "044-28312000",
      verified: true,
      rating: 4.6,
      established: "1990",
      freeTreatment: false,
    },
    // 7. Medical Shop (24/7)
    {
      id: 7,
      name: "MedPlus Pharmacy",
      type: "Medical Shop",
      area: "T. Nagar",
      location: "Near Pondy Bazaar, T. Nagar",
      serviceType: "Pharmacy",
      services: ["24/7 Open", "All Medicines", "Discount Available", "Home Delivery"],
      timing: "24 hours",
      emergency: true,
      ambulance: false,
      doctors: "Pharmacist",
      description: "24/7 medical shop with good discount on all medicines.",
      consultationFee: "Medicine cost only",
      contactName: "MedPlus",
      contactPhone: "98765 43212",
      verified: true,
      rating: 4.2,
      established: "2012",
      freeTreatment: false,
    },
    // 8. Skin Clinic
    {
      id: 8,
      name: "Skin & Hair Clinic",
      type: "Skin Clinic",
      area: "Adyar",
      location: "Gandhi Nagar, Adyar",
      serviceType: "Clinic",
      services: ["Skin Treatment", "Hair Treatment", "Acne", "Allergy"],
      timing: "10 AM - 7 PM",
      emergency: false,
      ambulance: false,
      doctors: "Dr. Lakshmi (Dermatologist)",
      description: "Skin and hair problems treatment. Affordable consultation.",
      consultationFee: "₹300-400",
      contactName: "Dr. Lakshmi",
      contactPhone: "98765 43213",
      verified: false,
      rating: 4.1,
      established: "2018",
      freeTreatment: false,
    },
    // 9. Diagnostic Center
    {
      id: 9,
      name: "Metro Scans & Labs",
      type: "Diagnostic Center",
      area: "Porur",
      location: "Near Ramachandra Hospital, Porur",
      serviceType: "Diagnostic",
      services: ["Blood Test", "X-Ray", "Scan", "ECG", "Health Package"],
      timing: "7 AM - 9 PM",
      emergency: false,
      ambulance: false,
      doctors: "Pathologists",
      description: "All types of lab tests and scans. 50% discount on packages.",
      consultationFee: "Test charges only",
      contactName: "Metro Scans",
      contactPhone: "98765 43214",
      verified: true,
      rating: 4.3,
      established: "2016",
      freeTreatment: false,
    },
    // 10. Ayurvedic Clinic
    {
      id: 10,
      name: "Ayur Health Clinic",
      type: "Ayurvedic",
      area: "Mylapore",
      location: "Near Mylapore Tank",
      serviceType: "Alternative Medicine",
      services: ["Ayurvedic Treatment", "Massage", "Herbal Medicine", "Panchakarma"],
      timing: "9 AM - 8 PM",
      emergency: false,
      ambulance: false,
      doctors: "Dr. Ramesh (Ayurveda)",
      description: "Natural treatment with Ayurveda. Good for chronic problems.",
      consultationFee: "₹200-300",
      contactName: "Dr. Ramesh",
      contactPhone: "98765 43215",
      verified: false,
      rating: 4.0,
      established: "2014",
      freeTreatment: false,
    },
  ];

  // Service types for filter
  const serviceTypes = ["Hospital", "Pharmacy", "Clinic", "Diagnostic", "Alternative Medicine"];
  const healthcareTypes = ["Multi-Speciality Hospital", "Government Hospital", "Medical Shop", "Eye Hospital", "Dental Clinic", "Children Hospital", "Skin Clinic", "Diagnostic Center", "Ayurvedic"];

  // Filter healthcare services
  const filteredHealthcare = healthcareData.filter(hc => {
    if (selectedArea !== "all" && hc.area !== selectedArea) return false;
    if (selectedType !== "all" && hc.type !== selectedType) return false;
    if (selectedService !== "all" && hc.serviceType !== selectedService) return false;
    
    if (quickFilter === "emergency" && !hc.emergency) return false;
    if (quickFilter === "pharmacy" && hc.serviceType !== "Pharmacy") return false;
    if (quickFilter === "free" && !hc.freeTreatment) return false;
    
    return true;
  });

  const handleContact = (hc) => {
    setContactHealthcare(hc);
    setShowContactModal(true);
  };

  const getTypeColor = (type) => {
    if (type.includes("Hospital")) return "bg-red-100 text-red-600";
    if (type.includes("Medical Shop") || type.includes("Pharmacy")) return "bg-green-100 text-green-600";
    if (type.includes("Clinic")) return "bg-blue-100 text-blue-600";
    if (type.includes("Diagnostic")) return "bg-purple-100 text-purple-600";
    return "bg-orange-100 text-orange-600";
  };

  const getEmergencyBadge = (emergency) => {
    return emergency ? "bg-red-500 text-white" : "bg-gray-200 text-gray-500";
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedType("all");
    setSelectedService("all");
    setQuickFilter("all");
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedArea !== "all") count++;
    if (selectedType !== "all") count++;
    if (selectedService !== "all") count++;
    if (quickFilter !== "all") count++;
    return count;
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[150px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] overflow-hidden">
        <img
          src={healthcareBanner}
          alt="Healthcare in Chennai"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 to-blue-900/90 flex items-center">
          <div className="container mx-auto px-3 sm:px-4">
            <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-white mb-0.5 sm:mb-1">
              <span className="text-yellow-300">Healthcare</span> - Hospitals & Clinics
            </h1>
            <p className="text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-200">
              Hospitals • Pharmacies • Clinics • 24/7 Emergency
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Alert - Very Important - Mobile Optimized */}
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-3">
        <div className="bg-red-50 border border-red-200 rounded-lg p-2 sm:p-3 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 xs:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl">🚨</span>
            <div>
              <p className="font-bold text-red-600 text-[10px] xs:text-xs sm:text-sm">Emergency? 24/7 Helpline</p>
              <p className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600">Any time day or night</p>
            </div>
          </div>
          <div className="flex gap-1.5 sm:gap-2 w-full xs:w-auto">
            <a href="tel:108" className="flex-1 xs:flex-none bg-red-600 text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-sm font-bold text-center">108 - Ambulance</a>
            <a href="tel:102" className="flex-1 xs:flex-none bg-blue-600 text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-sm font-bold text-center">102 - Hospital</a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-3 md:py-4">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-5">
          {/* Mobile Filter Toggle */}
          {isMobile && (
            <div className="sticky top-0 z-30 bg-white shadow-md rounded-lg p-2 sm:p-3 mb-1">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-between bg-red-600 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base sm:text-lg">🔍</span>
                  <span className="font-semibold text-sm sm:text-base">Filter Healthcare</span>
                </span>
                <div className="flex items-center gap-2">
                  {getActiveFiltersCount() > 0 && (
                    <span className="bg-yellow-400 text-red-900 text-xs font-bold px-2 py-1 rounded-full">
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
                    <span className="bg-red-100 text-red-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {selectedArea}
                      <button onClick={() => setSelectedArea("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {quickFilter === "emergency" && (
                    <span className="bg-red-100 text-red-800 text-[9px] xs:text-[10px] sm:text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      🚨 Emergency
                      <button onClick={() => setQuickFilter("all")} className="ml-1 font-bold">×</button>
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
                    <span>🔍</span> Filter Healthcare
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
                <h2 className="text-base sm:text-lg font-bold mb-3 text-gray-800 flex items-center gap-2">
                  <span>🔍</span> Filter Healthcare
                </h2>
              )}

              {/* Filter Content */}
              <div className="space-y-2.5 sm:space-y-3">
                {/* Area Filter */}
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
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
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="all">All Types</option>
                  {healthcareTypes.slice(0, 6).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                {/* Service Filter */}
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500 mb-1 sm:mb-2"
                >
                  <option value="all">All Services</option>
                  {serviceTypes.map(service => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>

                {/* Quick Filters */}
                <div>
                  <p className="text-[9px] xs:text-[10px] sm:text-xs font-medium mb-1 sm:mb-1.5 text-gray-700">Quick Filters</p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    <button 
                      onClick={() => setQuickFilter(quickFilter === "emergency" ? "all" : "emergency")}
                      className={`text-[8px] xs:text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-1 rounded ${
                        quickFilter === "emergency" 
                          ? "bg-red-600 text-white" 
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      🚨 Emergency
                    </button>
                    <button 
                      onClick={() => setQuickFilter(quickFilter === "pharmacy" ? "all" : "pharmacy")}
                      className={`text-[8px] xs:text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-1 rounded ${
                        quickFilter === "pharmacy" 
                          ? "bg-green-600 text-white" 
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      💊 24/7 Pharmacy
                    </button>
                    <button 
                      onClick={() => setQuickFilter(quickFilter === "free" ? "all" : "free")}
                      className={`text-[8px] xs:text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-1 rounded ${
                        quickFilter === "free" 
                          ? "bg-blue-600 text-white" 
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      🩺 Free Treatment
                    </button>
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
                      className="flex-1 bg-red-600 text-white py-1.5 sm:py-2 rounded text-[9px] xs:text-[10px] sm:text-xs font-medium hover:bg-red-700 transition"
                    >
                      Apply ({filteredHealthcare.length})
                    </button>
                  )}
                </div>
                
                {/* Results Count */}
                {!isMobile && (
                  <p className="text-center text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mt-1 sm:mt-2">
                    Found {filteredHealthcare.length} services
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Healthcare Cards */}
          <div className="flex-1">
            {/* Results Summary for Mobile */}
            {isMobile && !isFilterOpen && (
              <div className="bg-white rounded-lg shadow-sm p-2 mb-2 sm:mb-3">
                <p className="text-[10px] xs:text-xs text-gray-600 text-center">
                  <span className="font-semibold text-red-600">{filteredHealthcare.length}</span> healthcare services found
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
              {filteredHealthcare.map((hc) => (
                <div key={hc.id} className="bg-white rounded-lg shadow-sm hover:shadow border border-gray-100 p-2 sm:p-2.5 md:p-3">
                  
                  {/* Header with Name & Emergency Badge */}
                  <div className="flex justify-between items-start mb-1 sm:mb-1.5">
                    <h3 className="font-bold text-[10px] xs:text-xs sm:text-sm truncate max-w-[70%]">{hc.name}</h3>
                    {hc.emergency && (
                      <span className="bg-red-500 text-white text-[6px] xs:text-[7px] sm:text-[8px] px-1 py-0.5 rounded animate-pulse whitespace-nowrap">🚨 24/7</span>
                    )}
                  </div>

                  {/* Type Badges */}
                  <div className="flex flex-wrap gap-0.5 sm:gap-1 mb-1 sm:mb-1.5">
                    <span className={`text-[6px] xs:text-[7px] sm:text-[8px] px-1 sm:px-1.5 py-0.5 rounded-full ${getTypeColor(hc.type)}`}>
                      {hc.type.length > 15 ? hc.type.substring(0, 12) + '...' : hc.type}
                    </span>
                    <span className="bg-gray-100 text-gray-600 text-[6px] xs:text-[7px] sm:text-[8px] px-1 sm:px-1.5 py-0.5 rounded-full">
                      {hc.serviceType}
                    </span>
                    {hc.verified && (
                      <span className="bg-green-500 text-white text-[6px] xs:text-[7px] sm:text-[8px] px-1 py-0.5 rounded">✓</span>
                    )}
                  </div>

                  {/* Location */}
                  <div className="mb-0.5 sm:mb-1">
                    <span className="text-[6px] xs:text-[7px] sm:text-[8px] text-gray-500 block truncate">
                      📍 {hc.location.length > 25 ? hc.location.substring(0, 22) + '...' : hc.location}
                    </span>
                  </div>

                  {/* Timing & Ambulance */}
                  <div className="flex items-center justify-between mb-1 sm:mb-1.5">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <span className="text-[7px] xs:text-[8px] sm:text-[9px]">⏰</span>
                      <span className="text-[6px] xs:text-[7px] sm:text-[8px] font-medium">{hc.timing}</span>
                    </div>
                    {hc.ambulance && (
                      <span className="text-[6px] xs:text-[7px] sm:text-[8px] bg-blue-100 text-blue-600 px-1 py-0.5 rounded">🚑 Ambulance</span>
                    )}
                  </div>

                  {/* Services Preview */}
                  <div className="mb-1 sm:mb-1.5">
                    <div className="flex flex-wrap gap-0.5">
                      {hc.services.slice(0, 2).map((service, idx) => (
                        <span key={idx} className="text-[6px] xs:text-[7px] sm:text-[8px] bg-gray-100 text-gray-600 px-1 py-0.5 rounded">
                          {service}
                        </span>
                      ))}
                      {hc.services.length > 2 && (
                        <span className="text-[6px] xs:text-[7px] sm:text-[8px] text-gray-400">+{hc.services.length-2}</span>
                      )}
                    </div>
                  </div>

                  {/* Fee & Rating */}
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-600">{hc.consultationFee}</span>
                    <span className="text-[7px] xs:text-[8px] sm:text-[9px] bg-yellow-100 text-yellow-600 px-1 py-0.5 rounded">
                      ⭐ {hc.rating}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-1 sm:gap-1.5">
                    <button 
                      onClick={() => setSelectedHealthcare(hc)} 
                      className="flex-1 text-[8px] xs:text-[9px] sm:text-[10px] border border-red-600 text-red-600 py-1 sm:py-1.5 rounded hover:bg-red-50 transition"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => handleContact(hc)} 
                      className="flex-1 text-[8px] xs:text-[9px] sm:text-[10px] bg-red-600 text-white py-1 sm:py-1.5 rounded hover:bg-red-700 transition"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredHealthcare.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 text-center">
                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">🏥</div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-800 mb-1">No Healthcare Services Found</h3>
                <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mb-2 sm:mb-3">Try adjusting your filters</p>
                <button
                  onClick={resetFilters}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-[9px] xs:text-[10px] sm:text-xs"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal - Mobile Optimized */}
      {selectedHealthcare && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-sm w-full max-h-[80vh] overflow-y-auto">
            <div className="p-3 sm:p-4">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-2 sticky top-0 bg-white py-1 border-b">
                <h3 className="font-bold text-xs sm:text-sm">{selectedHealthcare.name}</h3>
                <button onClick={() => setSelectedHealthcare(null)} className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs">
                  ✕
                </button>
              </div>

              <div className="space-y-2 sm:space-y-2.5 text-[10px] xs:text-xs sm:text-sm mb-2 sm:mb-3">
                <div className="bg-red-50 p-2 rounded">
                  <p><span className="font-medium">Type:</span> {selectedHealthcare.type}</p>
                  <p><span className="font-medium">📍</span> {selectedHealthcare.location}</p>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  <div className="bg-gray-50 p-1.5 rounded">
                    <p className="font-medium text-[9px]">🕒 Timing</p>
                    <p className="text-[9px]">{selectedHealthcare.timing}</p>
                  </div>
                  <div className="bg-gray-50 p-1.5 rounded">
                    <p className="font-medium text-[9px]">💰 Fee</p>
                    <p className="text-[9px]">{selectedHealthcare.consultationFee}</p>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[9px] mb-0.5">🩺 Services:</p>
                  <div className="flex flex-wrap gap-0.5">
                    {selectedHealthcare.services.map((s, i) => (
                      <span key={i} className="text-[8px] bg-gray-100 px-1.5 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                </div>

                <p className="text-[9px] text-gray-600 bg-gray-50 p-2 rounded">{selectedHealthcare.description}</p>

                {selectedHealthcare.emergency && (
                  <div className="bg-red-50 p-2 rounded text-red-600 font-medium text-center text-[9px]">
                    🚨 24/7 Emergency Available
                  </div>
                )}

                <div className="bg-green-50 p-2 rounded">
                  <p className="font-medium text-[9px]">📞 Contact:</p>
                  <p className="font-bold text-green-600 text-xs">{selectedHealthcare.contactPhone}</p>
                  <p className="text-[8px] text-gray-600">{selectedHealthcare.contactName}</p>
                </div>
              </div>

              <div className="flex gap-1.5">
                <a 
                  href={`tel:${selectedHealthcare.contactPhone}`} 
                  className="flex-1 bg-green-600 text-white text-center py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-xs hover:bg-green-700 transition"
                >
                  📞 Call Now
                </a>
                <button 
                  onClick={() => {
                    setSelectedHealthcare(null);
                    handleContact(selectedHealthcare);
                  }}
                  className="flex-1 bg-blue-600 text-white text-center py-2 sm:py-2.5 rounded text-[9px] xs:text-[10px] sm:text-xs hover:bg-blue-700 transition"
                >
                  📋 Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactHealthcare && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-xs w-full p-3 sm:p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-xs sm:text-sm">{contactHealthcare.name}</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 text-xs"
              >
                ✕
              </button>
            </div>

            <div className="bg-green-50 p-2 sm:p-3 rounded-lg mb-2 sm:mb-3 text-center">
              <p className="text-[9px] xs:text-[10px] text-gray-600">Contact Number</p>
              <p className="text-base sm:text-lg font-bold text-green-600 break-words">{contactHealthcare.contactPhone}</p>
              <p className="text-[8px] xs:text-[9px] text-gray-500 mt-0.5">{contactHealthcare.contactName}</p>
            </div>

            <div className="flex gap-1.5 sm:gap-2">
              <a 
                href={`tel:${contactHealthcare.contactPhone}`} 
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

export default Healthcare;