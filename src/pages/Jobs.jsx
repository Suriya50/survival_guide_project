import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import jobsBanner from "../assets/images/homebann.png";

// Job Images
import job1 from "../assets/jobs/work0.png";
import job2 from "../assets/jobs/work1.png";
import job3 from "../assets/jobs/work2.png";
import job4 from "../assets/jobs/img3.png";
import job5 from "../assets/jobs/work4.png";
import job6 from "../assets/jobs/work5.png";
import job7 from "../assets/jobs/work6.png";
import job8 from "../assets/jobs/work7.png";
import job9 from "../assets/jobs/work8.png";
import job10 from "../assets/jobs/work9.png";
import job11 from "../assets/jobs/work10.png";
import job12 from "../assets/jobs/work11.png";
import job13 from "../assets/jobs/work12.png";

const Jobs = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedJobType, setSelectedJobType] = useState("all");
  const [selectedShift, setSelectedShift] = useState("all");
  const [selectedHours, setSelectedHours] = useState("all");
  const [salaryRange, setSalaryRange] = useState([3000, 15000]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactJob, setContactJob] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");
  const [quickFilters, setQuickFilters] = useState({
    fresher: false,
    workFromHome: false,
    verified: false,
    weekend: false,
    evening: false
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

  // Chennai Areas for Jobs
  const chennaiAreas = [
    "Velachery", "T. Nagar", "Adyar", "Anna Nagar", 
    "KK Nagar", "Nungambakkam", "Mylapore", "Guindy",
    "Porur", "Tambaram", "Perungudi", "Thoraipakkam",
    "OMR", "ECR", "Vadapalani", "Ashok Nagar",
    "Saidapet", "Chromepet", "Ambattur", "Avadi"
  ];

  // 13 Part-time Jobs Data - All with 5-6 hours only
  const jobsData = [
    // 1. Supermarket Jobs (Boys & Girls) - 6 hours
    {
      id: 1,
      title: "Supermarket Cashier (Part-time 6hrs)",
      company: "Reliance Smart",
      area: "Velachery",
      location: "Velachery Main Road, Near Vijaya Forum Mall",
      jobType: "Supermarket",
      category: "Retail",
      gender: "both",
      salary: 6000,
      salaryType: "monthly",
      shift: "Evening",
      hours: "6 hours/day",
      hoursValue: 6,
      timing: "4 PM - 10 PM",
      workingDays: "6 days/week",
      experience: "Fresher can apply",
      qualification: "10th Pass",
      description: "Part-time cashier for supermarket. Only 6 hours evening shift. Billing and customer service.",
      requirements: ["Good communication", "Basic English", "Friendly nature", "Honest"],
      benefits: ["Free uniform", "Snacks provided", "Weekly off"],
      images: [job1, job1, job1],
      contactName: "Kumar",
      contactPhone: "9876543210",
      contactEmail: "hr@reliance.com",
      verified: true,
      postedDate: "2026-02-15",
      applyBefore: "2026-03-15",
      workFromHome: false,
    },
    // 2. Bakery Jobs (Boys) - 5 hours
    {
      id: 2,
      title: "Bakery Assistant (Morning 5hrs)",
      company: "Paris Bakery",
      area: "T. Nagar",
      location: "Near Pondy Bazaar, T. Nagar",
      jobType: "Bakery",
      category: "Food",
      gender: "boys",
      salary: 5500,
      salaryType: "monthly",
      shift: "Morning",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "6 AM - 11 AM",
      workingDays: "6 days/week",
      experience: "Fresher can apply",
      qualification: "8th Pass",
      description: "Morning part-time in bakery. Help in bread packing and counter sales. Only 5 hours.",
      requirements: ["Hard working", "Early riser", "Hygiene conscious", "Team player"],
      benefits: ["Free breakfast", "Transport allowance", "Weekly off"],
      images: [job2, job2, job2],
      contactName: "Rajesh",
      contactPhone: "9876543211",
      contactEmail: "hr@parisbakery.com",
      verified: true,
      postedDate: "2026-02-14",
      applyBefore: "2026-03-14",
      workFromHome: false,
    },
    // 3. Delivery Boys (Boys) - 5 hours
    {
      id: 3,
      title: "Food Delivery (Part-time 5hrs)",
      company: "Zomato / Swiggy",
      area: "Adyar",
      location: "Adyar Signal Area",
      jobType: "Delivery",
      category: "Logistics",
      gender: "boys",
      salary: 8000,
      salaryType: "monthly",
      shift: "Flexible",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "Choose any 5 hours between 6 PM - 11 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "8th Pass",
      description: "Evening part-time delivery. Only 5 hours. Good for students. Own bike required.",
      requirements: ["Own bike/cycle", "Valid license", "Smartphone", "Google Maps knowledge"],
      benefits: ["Incentives extra", "Fuel allowance", "Flexible timings"],
      images: [job3, job3, job3],
      contactName: "Suresh",
      contactPhone: "9876543212",
      contactEmail: "hr@zomato.com",
      verified: true,
      postedDate: "2026-02-13",
      applyBefore: "2026-03-13",
      workFromHome: false,
    },
    // 4. Beauty Parlour Jobs (Girls) - 5 hours
    {
      id: 4,
      title: "Beautician Trainee (Part-time 5hrs)",
      company: "Lakme Salon",
      area: "Anna Nagar",
      location: "Anna Nagar East",
      jobType: "Beauty",
      category: "Services",
      gender: "girls",
      salary: 5000,
      salaryType: "monthly",
      shift: "Evening",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "4 PM - 9 PM",
      workingDays: "6 days/week",
      experience: "Fresher (Training provided)",
      qualification: "10th Pass",
      description: "Learn beauty services while working. Only 5 hours evening shift. Perfect for students.",
      requirements: ["Interest in beauty", "Good communication", "Punctual", "Well groomed"],
      benefits: ["Free training", "Product discounts", "Can study alongside"],
      images: [job4, job4, job4],
      contactName: "Priya",
      contactPhone: "9876543213",
      contactEmail: "hr@lakme.com",
      verified: true,
      postedDate: "2026-02-12",
      applyBefore: "2026-03-12",
      workFromHome: false,
    },
    // 5. Garment Shop (Girls) - 6 hours
    {
      id: 5,
      title: "Sales Girl (Part-time 6hrs)",
      company: "Nalli Silks",
      area: "T. Nagar",
      location: "Pondy Bazaar, T. Nagar",
      jobType: "Retail",
      category: "Sales",
      gender: "girls",
      salary: 6500,
      salaryType: "monthly",
      shift: "Evening",
      hours: "6 hours/day",
      hoursValue: 6,
      timing: "2 PM - 8 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "10th Pass",
      description: "Evening part-time in ladies garment shop. Help customers, billing. Only 6 hours.",
      requirements: ["Good fashion sense", "Pleasing personality", "Basic English", "Polite"],
      benefits: ["Staff discount", "Incentives", "Weekly off"],
      images: [job5, job5, job5],
      contactName: "Lakshmi",
      contactPhone: "9876543214",
      contactEmail: "hr@nalli.com",
      verified: true,
      postedDate: "2026-02-11",
      applyBefore: "2026-03-11",
      workFromHome: false,
    },
    // 6. Restaurant Jobs (Boys) - 5 hours
    {
      id: 6,
      title: "Waiter (Part-time 5hrs Evening)",
      company: "Saravana Bhavan",
      area: "Mylapore",
      location: "Near Mylapore Tank",
      jobType: "Restaurant",
      category: "Hospitality",
      gender: "boys",
      salary: 5500,
      salaryType: "monthly",
      shift: "Evening",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "6 PM - 11 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "8th Pass",
      description: "Evening part-time waiter. Only 5 hours. Serve food, clean tables.",
      requirements: ["Hard working", "Clean habits", "Customer friendly", "Team work"],
      benefits: ["Free dinner", "Tips share", "Uniform"],
      images: [job6, job6, job6],
      contactName: "Venkat",
      contactPhone: "9876543215",
      contactEmail: "hr@saravana.com",
      verified: true,
      postedDate: "2026-02-10",
      applyBefore: "2026-03-10",
      workFromHome: false,
    },
    // 7. Data Entry (Girls - Work from Home) - 4-5 hours
    {
      id: 7,
      title: "Data Entry (Work from Home 4hrs)",
      company: "Digital Solutions",
      area: "Work from Home",
      location: "Remote - Chennai Based",
      jobType: "Data Entry",
      category: "Office",
      gender: "girls",
      salary: 4500,
      salaryType: "monthly",
      shift: "Flexible",
      hours: "4 hours/day",
      hoursValue: 4,
      timing: "Any 4 hours between 9 AM - 9 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "10th Pass, Basic Computer",
      description: "Work from home data entry. Only 4 hours daily. Perfect for college girls.",
      requirements: ["Basic computer", "Typing speed 20 wpm", "Internet connection", "Self discipline"],
      benefits: ["Work from home", "Flexible hours", "Can study alongside"],
      images: [job7, job7, job7],
      contactName: "Selvi",
      contactPhone: "9876543216",
      contactEmail: "hr@digitalsolutions.com",
      verified: true,
      postedDate: "2026-02-09",
      applyBefore: "2026-03-09",
      workFromHome: true,
    },
    // 8. Medical Shop (Boys & Girls) - 6 hours
    {
      id: 8,
      title: "Medical Shop Assistant (Evening 6hrs)",
      company: "Apollo Pharmacy",
      area: "Porur",
      location: "Near Ramachandra Hospital",
      jobType: "Medical",
      category: "Healthcare",
      gender: "both",
      salary: 7000,
      salaryType: "monthly",
      shift: "Evening",
      hours: "6 hours/day",
      hoursValue: 6,
      timing: "4 PM - 10 PM",
      workingDays: "6 days/week",
      experience: "Fresher (12th Science preferred)",
      qualification: "12th Pass",
      description: "Evening part-time at pharmacy. Medicine delivery, billing. Only 6 hours.",
      requirements: ["Basic medical knowledge", "Honest", "Customer service", "Alert"],
      benefits: ["Medical allowance", "Night shift allowance", "PF"],
      images: [job8, job8, job8],
      contactName: "Anand",
      contactPhone: "9876543217",
      contactEmail: "hr@apollo.com",
      verified: true,
      postedDate: "2026-02-08",
      applyBefore: "2026-03-08",
      workFromHome: false,
    },
    // 9. Office Boy / Housekeeping (Boys) - 5 hours
    {
      id: 9,
      title: "Office Assistant (Morning 5hrs)",
      company: "Tech Park Solutions",
      area: "Guindy",
      location: "Guindy Industrial Estate",
      jobType: "Office",
      category: "Housekeeping",
      gender: "boys",
      salary: 5000,
      salaryType: "monthly",
      shift: "Morning",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "7 AM - 12 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "8th Pass",
      description: "Morning part-time office maintenance. Tea/coffee service, cleaning. Only 5 hours.",
      requirements: ["Clean habits", "Punctual", "Honest", "Good behavior"],
      benefits: ["Free breakfast", "Uniform", "Yearly bonus"],
      images: [job9, job9, job9],
      contactName: "Murali",
      contactPhone: "9876543218",
      contactEmail: "hr@techpark.com",
      verified: true,
      postedDate: "2026-02-07",
      applyBefore: "2026-03-07",
      workFromHome: false,
    },
    // 10. Tailoring Shop (Girls) - 5 hours
    {
      id: 10,
      title: "Tailoring Assistant (Part-time 5hrs)",
      company: "Fashion Tailors",
      area: "KK Nagar",
      location: "KK Nagar Bus Stand",
      jobType: "Tailoring",
      category: "Craft",
      gender: "girls",
      salary: 4800,
      salaryType: "monthly",
      shift: "Evening",
      hours: "5 hours/day",
      hoursValue: 5,
      timing: "3 PM - 8 PM",
      workingDays: "6 days/week",
      experience: "Basic stitching knowledge",
      qualification: "8th Pass",
      description: "Evening part-time in tailoring shop. Help in stitching, cutting. Only 5 hours.",
      requirements: ["Sewing machine knowledge", "Patience", "Creative", "Neat work"],
      benefits: ["Learn new designs", "Flexible timing", "Diwali bonus"],
      images: [job10, job10, job10],
      contactName: "Radha",
      contactPhone: "9876543219",
      contactEmail: "hr@fashiontailors.com",
      verified: false,
      postedDate: "2026-02-06",
      applyBefore: "2026-03-06",
      workFromHome: false,
    },
    // 11. Tution Teacher (Girls) - 3-4 hours
    {
      id: 11,
      title: "Home Tutor (Evening 3hrs)",
      company: "Private Tuition",
      area: "Tambaram",
      location: "Tambaram Sanatorium",
      jobType: "Teaching",
      category: "Education",
      gender: "girls",
      salary: 4000,
      salaryType: "monthly",
      shift: "Evening",
      hours: "3 hours/day",
      hoursValue: 3,
      timing: "5 PM - 8 PM",
      workingDays: "6 days/week",
      experience: "12th Pass",
      qualification: "12th Pass / College Student",
      description: "Teach 2-3 students near your home. Only 3 hours in evening. Perfect for college girls.",
      requirements: ["Good teaching skills", "Patient", "Subject knowledge", "Punctual"],
      benefits: ["Can study alongside", "Less stress", "Satisfying work"],
      images: [job11, job11, job11],
      contactName: "Priya",
      contactPhone: "9876543220",
      contactEmail: "priya@email.com",
      verified: true,
      postedDate: "2026-02-05",
      applyBefore: "2026-03-05",
      workFromHome: true,
    },
    // 12. Mobile Shop (Boys) - 6 hours
    {
      id: 12,
      title: "Mobile Shop Salesman (Evening 6hrs)",
      company: "Poorvika Mobiles",
      area: "Vadapalani",
      location: "Near Vadapalani Signal",
      jobType: "Mobile Shop",
      category: "Retail",
      gender: "boys",
      salary: 6500,
      salaryType: "monthly",
      shift: "Evening",
      hours: "6 hours/day",
      hoursValue: 6,
      timing: "3 PM - 9 PM",
      workingDays: "6 days/week",
      experience: "Fresher",
      qualification: "10th Pass",
      description: "Evening part-time in mobile shop. Sell phones, billing. Only 6 hours.",
      requirements: ["Interest in mobiles", "Good communication", "Sales skill", "Friendly"],
      benefits: ["Commission on sales", "Mobile discount", "Incentives"],
      images: [job12, job12, job12],
      contactName: "Suresh",
      contactPhone: "9876543221",
      contactEmail: "hr@poorvika.com",
      verified: true,
      postedDate: "2026-02-04",
      applyBefore: "2026-03-04",
      workFromHome: false,
    },
    // 13. Event Management (Boys & Girls) - Weekends only
    {
      id: 13,
      title: "Weekend Event Staff (8-10 hours)",
      company: "Events 360",
      area: "Perungudi",
      location: "Perungudi, OMR",
      jobType: "Event",
      category: "Events",
      gender: "both",
      salary: 400,
      salaryType: "daily",
      shift: "Weekend",
      hours: "8-10 hours (Sat-Sun only)",
      hoursValue: 9,
      timing: "8 AM - 6 PM (Weekends)",
      workingDays: "Weekends only",
      experience: "Fresher",
      qualification: "10th Pass",
      description: "Weekend only event staff. Perfect for students. Registration desk, ushering.",
      requirements: ["Good personality", "English speaking", "Smart appearance", "Energetic"],
      benefits: ["Free food", "Transport provided", "Networking"],
      images: [job13, job13, job13],
      contactName: "Karthik",
      contactPhone: "9876543222",
      contactEmail: "hr@events360.com",
      verified: true,
      postedDate: "2026-02-03",
      applyBefore: "2026-03-03",
      workFromHome: false,
    },
  ];

  // Job categories for filter
  const jobCategories = [
    "all",
    "Supermarket",
    "Bakery",
    "Delivery",
    "Beauty",
    "Retail",
    "Restaurant",
    "Data Entry",
    "Medical",
    "Office",
    "Tailoring",
    "Teaching",
    "Mobile Shop",
    "Event"
  ];

  // Hours options
  const hourOptions = ["all", "3-4 hours", "5 hours", "6 hours", "Weekends"];

  // Filter jobs based on selections
  const filteredJobs = jobsData.filter(job => {
    if (selectedArea !== "all" && job.area !== selectedArea) return false;
    if (selectedGender !== "all" && job.gender !== selectedGender && job.gender !== "both") return false;
    if (selectedJobType !== "all" && job.jobType !== selectedJobType) return false;
    
    if (selectedShift !== "all") {
      if (selectedShift === "morning" && job.shift !== "Morning") return false;
      if (selectedShift === "evening" && job.shift !== "Evening") return false;
      if (selectedShift === "flexible" && job.shift !== "Flexible") return false;
      if (selectedShift === "weekend" && job.shift !== "Weekend") return false;
    }

    if (selectedHours !== "all") {
      if (selectedHours === "3-4 hours" && (job.hoursValue > 4)) return false;
      if (selectedHours === "5 hours" && job.hoursValue !== 5) return false;
      if (selectedHours === "6 hours" && job.hoursValue !== 6) return false;
      if (selectedHours === "Weekends" && job.shift !== "Weekend") return false;
    }
    
    let salary = job.salary;
    if (job.salaryType === "daily") salary = job.salary * 8; // 8 weekend days per month
    
    if (salary < salaryRange[0] || salary > salaryRange[1]) return false;

    // Quick filters
    if (quickFilters.fresher && job.experience !== "Fresher" && job.experience !== "Fresher can apply") return false;
    if (quickFilters.workFromHome && !job.workFromHome) return false;
    if (quickFilters.verified && !job.verified) return false;
    if (quickFilters.weekend && job.shift !== "Weekend") return false;
    if (quickFilters.evening && job.shift !== "Evening") return false;

    return true;
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "salary-low") {
      const aSal = a.salaryType === "daily" ? a.salary * 8 : a.salary;
      const bSal = b.salaryType === "daily" ? b.salary * 8 : b.salary;
      return aSal - bSal;
    }
    if (sortBy === "salary-high") {
      const aSal = a.salaryType === "daily" ? a.salary * 8 : a.salary;
      const bSal = b.salaryType === "daily" ? b.salary * 8 : b.salary;
      return bSal - aSal;
    }
    if (sortBy === "hours-low") return a.hoursValue - b.hoursValue;
    return new Date(b.postedDate) - new Date(a.postedDate);
  });

  // Handle contact
  const handleContact = (job) => {
    setContactJob(job);
    setShowContactModal(true);
  };

  // Format currency
  const formatCurrency = (amount, type = "monthly") => {
    if (type === "daily") {
      return "₹" + amount + "/day";
    }
    return "₹" + amount.toLocaleString("en-IN") + "/mo";
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedGender("all");
    setSelectedJobType("all");
    setSelectedShift("all");
    setSelectedHours("all");
    setSalaryRange([3000, 15000]);
    setQuickFilters({
      fresher: false,
      workFromHome: false,
      verified: false,
      weekend: false,
      evening: false
    });
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedArea !== "all") count++;
    if (selectedGender !== "all") count++;
    if (selectedJobType !== "all") count++;
    if (selectedShift !== "all") count++;
    if (selectedHours !== "all") count++;
    if (quickFilters.fresher) count++;
    if (quickFilters.workFromHome) count++;
    if (quickFilters.verified) count++;
    if (quickFilters.weekend) count++;
    if (quickFilters.evening) count++;
    return count;
  };

  return (
    <div className="w-full min-h-screen font-sans bg-gray-50">
      {/* Hero Banner - Optimized for mobile */}
      <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden">
        <img
          src={jobsBanner}
          alt="Part-time Jobs in Chennai"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 flex items-center">
          <div className="container mx-auto px-3 sm:px-4 lg:px-6">
            <div className="max-w-3xl">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 sm:mb-2 md:mb-4">
                <span className="text-yellow-300">Part-time Jobs</span>
                <br className="block sm:hidden" /> (5-6 Hours Only)
              </h1>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-200 mb-2 sm:mb-3 md:mb-4 lg:mb-6">
                For Students, Bachelors & Girls • Perfect for Study & Work
              </p>
              <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs md:text-sm flex-wrap">
                <span className="text-blue-200">Home</span>
                <span className="text-blue-200">›</span>
                <span className="text-blue-200">Survival Guide</span>
                <span className="text-blue-200">›</span>
                <span className="text-white font-semibold">Part-time Jobs</span>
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
                  <span className="font-semibold text-sm sm:text-base">Filter Jobs</span>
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
                      {selectedGender === "boys" ? "👨 Boys" : selectedGender === "girls" ? "👩 Girls" : "👥 Both"}
                      <button onClick={() => setSelectedGender("all")} className="ml-1 font-bold">×</button>
                    </span>
                  )}
                  {quickFilters.workFromHome && (
                    <span className="bg-blue-100 text-blue-800 text-[10px] sm:text-xs px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                      🏠 WFH
                      <button onClick={() => setQuickFilters({...quickFilters, workFromHome: false})} className="ml-1 font-bold">×</button>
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
                    <span className="text-base sm:text-lg">🔍</span> Filter Jobs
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
                  <span className="text-base sm:text-lg">🔍</span> Filter Part-time Jobs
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

                {/* Job Type Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Job Category
                  </label>
                  <select
                    value={selectedJobType}
                    onChange={(e) => setSelectedJobType(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
                  >
                    {jobCategories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === "all" ? "All Categories" : cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Shift Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Shift
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    <button
                      onClick={() => setSelectedShift("all")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition ${
                        selectedShift === "all"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedShift("morning")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition ${
                        selectedShift === "morning"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Morning
                    </button>
                    <button
                      onClick={() => setSelectedShift("evening")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition ${
                        selectedShift === "evening"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Evening
                    </button>
                    <button
                      onClick={() => setSelectedShift("flexible")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition ${
                        selectedShift === "flexible"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Flexible
                    </button>
                    <button
                      onClick={() => setSelectedShift("weekend")}
                      className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition col-span-2 ${
                        selectedShift === "weekend"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Weekends Only
                    </button>
                  </div>
                </div>

                {/* Hours Filter */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Working Hours
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    {hourOptions.map(hours => (
                      <button
                        key={hours}
                        onClick={() => setSelectedHours(hours)}
                        className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] xs:text-xs font-medium transition ${
                          selectedHours === hours
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {hours === "all" ? "All" : hours}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Salary Range */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
                    Monthly Salary: {formatCurrency(salaryRange[0])} - {formatCurrency(salaryRange[1])}
                  </label>
                  <div className="flex flex-col gap-2">
                    <input
                      type="range"
                      min="3000"
                      max="15000"
                      step="500"
                      value={salaryRange[0]}
                      onChange={(e) => setSalaryRange([parseInt(e.target.value), salaryRange[1]])}
                      className="w-full h-1.5 sm:h-2"
                    />
                    <input
                      type="range"
                      min="3000"
                      max="15000"
                      step="500"
                      value={salaryRange[1]}
                      onChange={(e) => setSalaryRange([salaryRange[0], parseInt(e.target.value)])}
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
                        checked={quickFilters.fresher}
                        onChange={(e) => setQuickFilters({...quickFilters, fresher: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Fresher Friendly</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.workFromHome}
                        onChange={(e) => setQuickFilters({...quickFilters, workFromHome: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Work from Home</span>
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
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.weekend}
                        onChange={(e) => setQuickFilters({...quickFilters, weekend: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Weekend Only</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs sm:text-sm">
                      <input 
                        type="checkbox" 
                        checked={quickFilters.evening}
                        onChange={(e) => setQuickFilters({...quickFilters, evening: e.target.checked})}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600"
                      />
                      <span>Evening Shift</span>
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
                      Apply ({filteredJobs.length})
                    </button>
                  )}
                </div>

                {/* Results Count - Mobile */}
                {isMobile && (
                  <div className="text-center text-xs sm:text-sm text-gray-600 pt-2 border-t">
                    Found {filteredJobs.length} part-time jobs
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content - Job Listings */}
          <div className="flex-1">
            {/* Sort Bar - Mobile Optimized */}
            <div className="bg-white rounded-xl shadow-md p-2 sm:p-3 lg:p-4 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2">
                <div className="text-xs sm:text-sm lg:text-base text-gray-700">
                  <span className="font-semibold">{filteredJobs.length}</span> part-time jobs available
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs lg:text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded-lg focus:outline-none text-[10px] sm:text-xs lg:text-sm"
                  >
                    <option value="latest">Latest</option>
                    <option value="salary-low">Salary: Low to High</option>
                    <option value="salary-high">Salary: High to Low</option>
                    <option value="hours-low">Hours: Low to High</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Job Grid - Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
              {sortedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
                >
                  {/* Job Image */}
                  <div className="relative h-32 xs:h-36 sm:h-40 md:h-44 lg:h-40 xl:h-44 overflow-hidden">
                    <img
                      src={job.images[0]}
                      alt={job.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      loading="lazy"
                    />
                    {job.verified && (
                      <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 bg-green-500 text-white text-[8px] xs:text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded-full flex items-center gap-0.5 sm:gap-1">
                        <span>✓</span> Verified
                      </div>
                    )}
                    <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-purple-600 text-white text-[8px] xs:text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded-full">
                      {job.hours}
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="p-2.5 sm:p-3 lg:p-4 xl:p-5">
                    <h3 className="text-xs sm:text-sm lg:text-base xl:text-lg font-bold text-gray-800 mb-0.5 sm:mb-1 line-clamp-1">
                      {job.title}
                    </h3>
                    
                    <div className="flex items-center gap-0.5 sm:gap-1 text-gray-600 text-[10px] xs:text-xs sm:text-xs lg:text-sm mb-1">
                      <span className="text-xs">🏢</span>
                      <span className="truncate">{job.company}</span>
                    </div>

                    <div className="flex items-center gap-0.5 sm:gap-1 text-gray-600 text-[10px] xs:text-xs sm:text-xs lg:text-sm mb-1.5 sm:mb-2">
                      <span className="text-xs">📍</span>
                      <span className="truncate">{job.area}</span>
                    </div>

                    {/* Salary and Gender */}
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <div>
                        <span className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-green-600">
                          {formatCurrency(job.salary, job.salaryType)}
                        </span>
                      </div>
                      <div className={`text-[8px] xs:text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ${
                        job.gender === "boys" 
                          ? "bg-blue-100 text-blue-600" 
                          : job.gender === "girls"
                          ? "bg-pink-100 text-pink-600"
                          : "bg-purple-100 text-purple-600"
                      }`}>
                        {job.gender === "boys" ? "👨 Boys" : job.gender === "girls" ? "👩 Girls" : "👥 Both"}
                      </div>
                    </div>

                    {/* Hours and Timing */}
                    <div className="flex items-center gap-0.5 sm:gap-1 text-[10px] xs:text-xs sm:text-xs text-gray-600 mb-1.5 sm:mb-2 flex-wrap">
                      <span className="text-xs">⏰</span>
                      <span className="font-semibold text-blue-600">{job.hours}</span>
                      <span className="hidden xs:inline">•</span>
                      <span className="truncate">{job.timing}</span>
                    </div>

                    {/* Requirements Preview */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2 sm:mb-3">
                      <span className="text-[8px] xs:text-[10px] sm:text-xs bg-gray-100 text-gray-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        {job.experience}
                      </span>
                      <span className="text-[8px] xs:text-[10px] sm:text-xs bg-gray-100 text-gray-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                        {job.qualification}
                      </span>
                      {job.workFromHome && (
                        <span className="text-[8px] xs:text-[10px] sm:text-xs bg-green-100 text-green-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                          🏠 WFH
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1 sm:gap-1.5 lg:gap-2">
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="flex-1 px-1.5 sm:px-2 lg:px-3 py-1 sm:py-1.5 lg:py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-[9px] xs:text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleContact(job)}
                        className="flex-1 px-1.5 sm:px-2 lg:px-3 py-1 sm:py-1.5 lg:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-[9px] xs:text-[10px] sm:text-xs lg:text-sm font-medium"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredJobs.length === 0 && (
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 lg:p-8 xl:p-12 text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-2 sm:mb-3 lg:mb-4">💼</div>
                <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800 mb-1 sm:mb-2">No Part-time Jobs Found</h3>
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

      {/* Job Details Modal - Mobile Optimized */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="p-3 sm:p-4 lg:p-5 xl:p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-2 sm:mb-3 lg:mb-4 sticky top-0 bg-white py-2 border-b">
                <h2 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800">Job Details</h2>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
                >
                  ✕
                </button>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-3 gap-1 sm:gap-1.5 lg:gap-2 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
                {selectedJob.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Job ${index + 1}`}
                    className="w-full h-14 xs:h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 object-cover rounded-lg"
                    loading="lazy"
                  />
                ))}
              </div>

              {/* Job Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
                <div>
                  <h3 className="text-xs sm:text-sm lg:text-base xl:text-lg font-bold mb-1 sm:mb-2">{selectedJob.title}</h3>
                  <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 mb-1">🏢 {selectedJob.company}</p>
                  <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">📍 {selectedJob.location}</p>
                  
                  <div className="space-y-1.5 sm:space-y-2 mb-2 sm:mb-3">
                    <DetailRow label="💰 Salary" value={formatCurrency(selectedJob.salary, selectedJob.salaryType)} highlight />
                    <DetailRow label="⏰ Hours" value={selectedJob.hours} />
                    <DetailRow label="🕒 Timing" value={selectedJob.timing} />
                    <DetailRow label="📅 Working Days" value={selectedJob.workingDays} />
                    <DetailRow label="🎓 Qualification" value={selectedJob.qualification} />
                    <DetailRow label="💪 Experience" value={selectedJob.experience} />
                    <DetailRow 
                      label="👥 Gender" 
                      value={
                        <span className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] xs:text-xs ${
                          selectedJob.gender === "boys" 
                            ? "bg-blue-100 text-blue-600" 
                            : selectedJob.gender === "girls"
                            ? "bg-pink-100 text-pink-600"
                            : "bg-purple-100 text-purple-600"
                        }`}>
                          {selectedJob.gender === "boys" ? "👨 Boys Only" : selectedJob.gender === "girls" ? "👩 Girls Only" : "👥 Boys & Girls"}
                        </span>
                      } 
                    />
                    <DetailRow label="📅 Apply Before" value={<span className="text-red-600">{selectedJob.applyBefore}</span>} />
                  </div>

                  <h4 className="font-bold text-xs sm:text-sm mb-1">Job Description:</h4>
                  <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">{selectedJob.description}</p>

                  <h4 className="font-bold text-xs sm:text-sm mb-1">Requirements:</h4>
                  <ul className="list-disc list-inside mb-2 sm:mb-3">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index} className="text-[10px] xs:text-xs sm:text-sm text-gray-600">{req}</li>
                    ))}
                  </ul>

                  <h4 className="font-bold text-xs sm:text-sm mb-1">Benefits:</h4>
                  <ul className="list-disc list-inside">
                    {selectedJob.benefits.map((benefit, index) => (
                      <li key={index} className="text-[10px] xs:text-xs sm:text-sm text-gray-600">{benefit}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* Contact Section */}
                  <div className="p-2 sm:p-3 lg:p-4 bg-blue-50 rounded-xl">
                    <h4 className="font-bold mb-1.5 sm:mb-2 lg:mb-3 text-xs sm:text-sm">Contact Employer</h4>
                    <div className="space-y-1 sm:space-y-1.5 lg:space-y-2">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">👤</span>
                        <span className="text-[10px] xs:text-xs sm:text-sm">{selectedJob.contactName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">📞</span>
                        <span className="font-bold text-xs xs:text-sm sm:text-base">{selectedJob.contactPhone}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm">📧</span>
                        <span className="text-[10px] xs:text-xs sm:text-sm truncate">{selectedJob.contactEmail}</span>
                      </div>
                    </div>
                    <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3 lg:mt-4">
                      <a
                        href={`tel:${selectedJob.contactPhone}`}
                        className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-center text-[10px] xs:text-xs sm:text-sm"
                      >
                        📞 Call
                      </a>
                      <button
                        onClick={() => {
                          setSelectedJob(null);
                          handleContact(selectedJob);
                        }}
                        className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-[10px] xs:text-xs sm:text-sm"
                      >
                        💬 Message
                      </button>
                    </div>
                  </div>

                  {/* Posted Date */}
                  <div className="mt-2 sm:mt-3 lg:mt-4 text-[10px] xs:text-xs text-gray-500">
                    Posted on: {selectedJob.postedDate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal - Mobile Optimized */}
      {showContactModal && contactJob && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full p-3 sm:p-4 lg:p-5 xl:p-6">
            <div className="flex justify-between items-center mb-2 sm:mb-3 lg:mb-4">
              <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold">Apply for Job</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="text-center mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl mb-1 sm:mb-2 lg:mb-3">💼</div>
              <h4 className="font-bold text-xs sm:text-sm lg:text-base mb-0.5 sm:mb-1">{contactJob.title}</h4>
              <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600">{contactJob.company} - {contactJob.area}</p>
              <p className="text-[10px] xs:text-xs sm:text-sm text-blue-600 mt-1">{contactJob.hours} • {contactJob.timing}</p>
            </div>

            <div className="space-y-2 sm:space-y-2.5 lg:space-y-3 mb-3 sm:mb-4 lg:mb-5 xl:mb-6">
              <ContactInfo label="Contact Person" value={contactJob.contactName} bg="blue" />
              <ContactInfo label="Phone Number" value={contactJob.contactPhone} bg="green" highlight />
              <ContactInfo label="Email" value={contactJob.contactEmail} bg="purple" />
              <ContactInfo label="Salary" value={formatCurrency(contactJob.salary, contactJob.salaryType)} bg="yellow" />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 lg:gap-3">
              <a
                href={`tel:${contactJob.contactPhone}`}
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

            <p className="text-[8px] xs:text-[10px] text-center text-gray-500 mt-3 sm:mt-4">
              Mention "V2C" when calling for better response
            </p>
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
    <div className={`text-[10px] xs:text-xs sm:text-sm ${highlight ? 'text-green-600 font-bold' : 'text-gray-700'}`}>
      {value}
    </div>
  </div>
);

const ContactInfo = ({ label, value, bg, highlight }) => (
  <div className={`p-2 sm:p-2.5 lg:p-3 bg-${bg}-50 rounded-lg`}>
    <div className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600">{label}</div>
    <div className={`text-xs xs:text-sm sm:text-base font-bold ${highlight ? 'text-green-600' : ''} break-words`}>
      {value}
    </div>
  </div>
);

export default Jobs;