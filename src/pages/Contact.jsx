import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import contactBanner from "../assets/images/homebann.png";

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    village: "",
    helpType: "",
    message: ""
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [selectedHelp, setSelectedHelp] = useState(null);
  const [showCallModal, setShowCallModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Check mobile view on resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would send to backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    
    // Clear form
    setFormData({
      name: "",
      phone: "",
      email: "",
      village: "",
      helpType: "",
      message: ""
    });
  };

  // Help categories for villagers
  const helpCategories = [
    {
      icon: "🏠",
      title: "Room Help",
      desc: "Find PG, hostel or room",
      phone: "98765 43210",
      person: "Kumar (Tamil)"
    },
    {
      icon: "💼",
      title: "Job Help",
      desc: "Part-time job assistance",
      phone: "98765 43211",
      person: "Rajesh (Tamil/English)"
    },
    {
      icon: "🍛",
      title: "Food Help",
      desc: "Tiffin, mess, food services",
      phone: "98765 43212",
      person: "Priya (Tamil)"
    },
    {
      icon: "🚌",
      title: "Travel Help",
      desc: "Bus, train, route guidance",
      phone: "98765 43213",
      person: "Selvi (Tamil/English)"
    },
    {
      icon: "🚨",
      title: "Emergency",
      desc: "Urgent help needed",
      phone: "98765 43214",
      person: "24/7 Helpline"
    },
    {
      icon: "👥",
      title: "General",
      desc: "Any other questions",
      phone: "98765 43215",
      person: "Team V2C"
    }
  ];

  // Office locations
  const offices = [
    {
      area: "Velachery",
      address: "Vijaya Nagar, Near Metro Station, Velachery, Chennai - 600042",
      phone: "98765 43210",
      timing: "9 AM - 8 PM",
      person: "Kumar"
    },
    {
      area: "T. Nagar",
      address: "Near Pondy Bazaar, T. Nagar, Chennai - 600017",
      phone: "98765 43211",
      timing: "9 AM - 8 PM",
      person: "Rajesh"
    },
    {
      area: "Adyar",
      address: "Gandhi Nagar, Adyar, Chennai - 600020",
      phone: "98765 43212",
      timing: "9 AM - 8 PM",
      person: "Priya"
    }
  ];

  // FAQs for villagers
  const faqs = [
    {
      q: "V2C service free ah?",
      a: "Aama! V2C completely free. Rooms, jobs, food - ellam free. No charges."
    },
    {
      q: "Room pakka help pannuveengala?",
      a: "Yes. Unga budget ku area la room, PG, hostel help pannuvom."
    },
    {
      q: "Part-time job kedaikkuma?",
      a: "Kedaikkum. Supermarket, bakery, delivery, shop - ellam part-time jobs."
    },
    {
      q: "Na hostel la iruken, food kedaikkuma?",
      a: "Tiffin service, mess, home food - ellam help pannuvom."
    },
    {
      q: "Bus route theriyala, help pannuveengala?",
      a: "Yenga? Enga? Sollunga. Bus number, route, fare - ellam solvom."
    }
  ];

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[150px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[250px] overflow-hidden">
        <img
          src={contactBanner}
          alt="Contact V2C"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 flex items-center">
          <div className="container mx-auto px-3 sm:px-4">
            <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-0.5 sm:mb-1">
              <span className="text-yellow-300">Contact V2C</span> - Namma Chennai Help
            </h1>
            <p className="text-[10px] xs:text-xs sm:text-sm md:text-base lg:text-lg text-gray-200">
              Village to Chennai • Free Help • Tamil la pesunga
            </p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="fixed top-16 sm:top-20 right-2 sm:right-4 left-2 sm:left-auto bg-green-500 text-white px-3 sm:px-4 py-2 rounded-lg shadow-lg z-50 text-xs sm:text-sm">
          ✅ Form sent! We'll call you soon. 
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        {/* Quick Help Cards - Very Important for Villagers */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 text-center">
            🚀 Immediate Help - Direct Call 
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            {helpCategories.map((help, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg shadow-sm hover:shadow-md p-2 sm:p-3 text-center cursor-pointer border border-gray-100 transition"
                onClick={() => {
                  setSelectedHelp(help);
                  setShowCallModal(true);
                }}
              >
                <div className="text-xl sm:text-2xl mb-0.5 sm:mb-1">{help.icon}</div>
                <h3 className="font-bold text-[10px] xs:text-xs sm:text-sm">{help.title}</h3>
                <p className="text-[7px] xs:text-[8px] sm:text-[9px] text-gray-500 mb-0.5 sm:mb-1">{help.desc}</p>
                <p className="text-[6px] xs:text-[7px] sm:text-[8px] text-blue-600 truncate">{help.person}</p>
                <div className="mt-1 text-[7px] xs:text-[8px] sm:text-[9px] bg-green-100 text-green-600 py-0.5 rounded">
                  📞 Call Now
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {/* Left Side - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-5">
              <h2 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4">
                📝 Send Message - Naanga Call Pannuvom 
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div>
                    <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                      Your Name * 
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="ex: Ramesh"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                      Phone Number * 
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      pattern="[0-9]{10}"
                      maxLength="10"
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="10 digit number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div>
                    <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                      Village / Town 
                    </label>
                    <input
                      type="text"
                      name="village"
                      value={formData.village}
                      onChange={handleChange}
                      required
                      className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="ex: Trichy, Madurai, etc"
                    />
                  </div>
                </div>

                <div className="mb-3 sm:mb-4">
                  <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                    What help you need?  
                  </label>
                  <select
                    name="helpType"
                    value={formData.helpType}
                    onChange={handleChange}
                    required
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select </option>
                    <option value="room">🏠 Room / PG needed </option>
                    <option value="job">💼 Part-time job needed </option>
                    <option value="food">🍛 Food / Tiffin needed </option>
                    <option value="travel">🚌 Travel / Route help </option>
                    <option value="emergency">🚨 Emergency help </option>
                    <option value="other">❓ Other </option>
                  </select>
                </div>

                <div className="mb-3 sm:mb-4">
                  <label className="block text-[10px] xs:text-xs sm:text-sm font-medium mb-1">
                    Message (Tamil la sollalam) * 
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border rounded-lg text-[10px] xs:text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tamil la sollunga... naanga help pannuvom "
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2.5 sm:py-3 rounded-lg font-medium text-xs sm:text-sm hover:bg-blue-700 transition"
                >
                  📤 Send Message - We'll Call You 
                </button>
              </form>

              <p className="text-[8px] xs:text-[9px] sm:text-[10px] text-gray-500 mt-2 sm:mt-3 text-center">
                ⏱️ We'll call you within 2-4 hours. Free service. 
              </p>
            </div>
          </div>

          {/* Right Side - Direct Contacts */}
          <div className="lg:col-span-1">
            {/* Emergency Contact - Very Important */}
            <div className="bg-red-50 rounded-lg shadow-md p-3 sm:p-4 mb-3 sm:mb-4 border border-red-200">
              <h3 className="font-bold text-red-600 mb-1 sm:mb-2 flex items-center gap-1 text-xs sm:text-sm">
                <span className="text-lg sm:text-xl">🚨</span> Emergency - 24/7 
              </h3>
              <p className="text-[10px] xs:text-xs sm:text-sm mb-2 text-gray-700">Urgent help needed? Direct call</p>
              <a 
                href="tel:9876543214" 
                className="block bg-red-600 text-white text-center py-2.5 sm:py-3 rounded-lg font-bold text-base sm:text-lg hover:bg-red-700 transition"
              >
                📞 98765 43214
              </a>
              <p className="text-[8px] xs:text-[9px] sm:text-[10px] text-gray-500 mt-1 sm:mt-2 text-center">
                Any time day or night 
              </p>
            </div>

            {/* Office Locations */}
            <div className="bg-white rounded-lg shadow-md p-3 sm:p-4">
              <h3 className="font-bold mb-2 sm:mb-3 text-xs sm:text-sm">📍 Our Offices - Direct Visit </h3>
              
              {offices.map((office, index) => (
                <div key={index} className="mb-2 sm:mb-3 pb-2 border-b last:border-0">
                  <h4 className="font-medium text-[10px] xs:text-xs sm:text-sm">{office.area}</h4>
                  <p className="text-[8px] xs:text-[9px] sm:text-[10px] text-gray-600 mb-1">{office.address}</p>
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-[7px] xs:text-[8px] sm:text-[9px]">
                    <span className="bg-blue-50 px-1.5 py-0.5 rounded">📞 {office.phone}</span>
                    <span className="bg-gray-50 px-1.5 py-0.5 rounded">🕒 {office.timing}</span>
                    <span className="bg-green-50 px-1.5 py-0.5 rounded">👤 {office.person}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section - For Villagers */}
        <div className="mt-6 sm:mt-8 bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-5">
          <h2 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 text-center">
            ❓ Frequently Asked Questions (Tamil la)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 p-2 sm:p-3 rounded-lg">
                <p className="font-medium text-[10px] xs:text-xs sm:text-sm mb-0.5 sm:mb-1">Q: {faq.q}</p>
                <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600">A: {faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-6 sm:mt-8 bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-5">
          <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3">📍 Our Main Office </h2>
          <div className="bg-gray-200 h-[150px] sm:h-[180px] md:h-[200px] rounded-lg flex items-center justify-center">
            <div className="text-center">
              <span className="text-3xl sm:text-4xl block mb-1 sm:mb-2">📍</span>
              <p className="text-xs sm:text-sm font-medium">V2C Help Center</p>
              <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600">Velachery, Chennai - 600042</p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] xs:text-[10px] sm:text-xs text-blue-600 mt-1 sm:mt-2 inline-block hover:underline"
              >
                Google Map link here (Google Maps)
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Call Modal - Mobile Optimized */}
      {showCallModal && selectedHelp && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-sm w-full p-4 sm:p-5">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-3xl sm:text-4xl mb-1 sm:mb-2">{selectedHelp.icon}</div>
              <h3 className="font-bold text-sm sm:text-base md:text-lg">{selectedHelp.title}</h3>
              <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600">{selectedHelp.desc}</p>
            </div>

            <div className="bg-green-50 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4 text-center">
              <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mb-0.5 sm:mb-1">Direct Contact </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">{selectedHelp.phone}</p>
              <p className="text-[8px] xs:text-[9px] sm:text-[10px] text-gray-500 mt-0.5 sm:mt-1">{selectedHelp.person}</p>
            </div>

            <div className="flex gap-2">
              <a 
                href={`tel:${selectedHelp.phone.replace(/\s/g, '')}`} 
                className="flex-1 bg-green-600 text-white py-2.5 sm:py-3 rounded-lg text-center font-medium text-xs sm:text-sm hover:bg-green-700 transition"
              >
                📞 Call Now 
              </a>
              <button 
                onClick={() => setShowCallModal(false)} 
                className="flex-1 border border-gray-300 py-2.5 sm:py-3 rounded-lg font-medium text-xs sm:text-sm hover:bg-gray-50 transition"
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

export default Contact;