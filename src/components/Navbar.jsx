import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const profileMenuRef = useRef(null);

  // Check for logged in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
  }, [location]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
    alert("👋 Logged out successfully!");
    navigate("/");
  };

  // Check if link is active
  const isActive = (path) => location.pathname === path;

  // Check if any dropdown item is active
  const isDropdownActive = () => {
    const dropdownPaths = ["/rooms", "/pg", "/jobs", "/food", "/travel", "/healthcare"];
    return dropdownPaths.includes(location.pathname);
  };

  // Navigation links data
  const navLinks = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/about", label: "About", icon: "ℹ️" },
    { path: "/post", label: "Post", icon: "📝" },
    { path: "/contact", label: "Contact", icon: "📞" },
  ];

  // Dropdown links data
  const dropdownLinks = [
    { path: "/rooms", label: "Rooms Rent", icon: "🏢" },
    { path: "/pg", label: "PG / Hostel", icon: "🏘️" },
    { path: "/jobs", label: "Part-time Jobs", icon: "💼" },
    { path: "/food", label: "Food Services", icon: "🍽️" },
    { path: "/travel", label: "Travel Routes", icon: "🚌" },
    { path: "/healthcare", label: "Healthcare", icon: "🏥" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 backdrop-blur-md py-3"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between">
          {/* ===== LOGO SECTION ===== */}
          <Link to="/" className="flex items-center">
            <div>
              <div className="flex items-baseline">
                <span className="text-2xl sm:text-3xl font-black text-blue-600">V2C</span>
                <span className="text-xs sm:text-sm font-light text-gray-400 ml-1">.com</span>
              </div>
              <p className="text-[8px] sm:text-[10px] text-gray-500 tracking-wider">survival guide</p>
            </div>
          </Link>

          {/* ===== DESKTOP MENU ===== */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {/* Desktop Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-medium transition-colors group text-sm xl:text-base ${
                  isActive(link.path)
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600 transform origin-left transition-transform duration-300 ${
                    isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}

            {/* ===== SURVIVAL GUIDE DROPDOWN ===== */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className={`flex items-center gap-1 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-2 py-1 text-sm xl:text-base ${
                  isDropdownActive()
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                Survival Guide
                <svg
                  className={`w-3 h-3 xl:w-4 xl:h-4 transition-transform duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1 animate-fadeIn"
                  role="menu"
                >
                  {dropdownLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-2 px-4 py-2 transition-colors text-sm ${
                        isActive(link.path)
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="text-base">{link.icon}</span>
                      <span>{link.label}</span>
                      {isActive(link.path) && (
                        <span className="ml-auto text-blue-600 text-xs">✓</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* ===== AUTH BUTTONS with PROFILE DROPDOWN ===== */}
            <div className="flex items-center gap-2 ml-2">
              {currentUser ? (
                // Show profile dropdown when logged in
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    <span className="text-lg">👤</span>
                    <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
                      {currentUser.name}
                    </span>
                    <svg
                      className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                        isProfileMenuOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs text-gray-500">Signed in as</p>
                        <p className="text-sm font-semibold text-gray-800">{currentUser.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                      >
                        <span>🚪</span>
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Show login/register when not logged in
                <>
                  <Link
                    to="/login"
                    className={`px-4 py-1.5 rounded-md font-medium transition-all duration-300 text-sm ${
                      isActive("/login")
                        ? "bg-blue-600 text-white shadow-md"
                        : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className={`px-4 py-1.5 rounded-md font-medium transition-all duration-300 text-sm ${
                      isActive("/register")
                        ? "bg-blue-700 text-white shadow-lg"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* ===== MOBILE MENU BUTTON ===== */}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ===== MOBILE MENU - APP STYLE ===== */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden fixed inset-x-0 top-[57px] sm:top-[65px] bottom-0 bg-white z-40 overflow-y-auto animate-slideDown"
        >
          {/* User Profile Section - Mobile */}
          {currentUser && (
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg">{currentUser.name}</p>
                  <p className="text-xs text-blue-100">{currentUser.email}</p>
                </div>
              </div>
            </div>
          )}

          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-1">
              
              {/* Mobile Navigation Links with Icons */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-blue-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-xl">{link.icon}</span>
                  <span>{link.label}</span>
                  {isActive(link.path) && (
                    <span className="ml-auto text-white">✓</span>
                  )}
                </Link>
              ))}

              {/* Mobile Survival Guide Section */}
              <div className="pt-2">
                <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Survival Guide
                </p>
                <div className="space-y-1">
                  {dropdownLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive(link.path)
                          ? "bg-blue-600 text-white"
                          : "text-gray-700 hover:bg-blue-50"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Auth Buttons */}
              {!currentUser && (
                <div className="border-t border-gray-100 pt-4 mt-2">
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      className="w-full text-center px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="w-full text-center px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                </div>
              )}

              {/* Mobile Logout Button for Logged In Users */}
              {currentUser && (
                <div className="border-t border-gray-100 pt-4 mt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>🚪</span> Logout
                  </button>
                </div>
              )}

              {/* Mobile Footer */}
              <div className="border-t border-gray-100 pt-4 mt-2">
                <p className="text-center text-xs text-gray-400">
                  © 2026 V2C Survival Guide
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== ANIMATIONS CSS ===== */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-slideDown { animation: slideDown 0.2s ease-out; }
      `}</style>
    </nav>
  );
};

export default Navbar;