import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import postBanner from "../assets/images/homebann.png";

const Post = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [postType, setPostType] = useState("");
  const [formData, setFormData] = useState({
    // Common Fields
    title: "",
    description: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    location: "",
    area: "",
    
    // Room/PG Fields
    propertyType: "room",
    rent: "",
    deposit: "",
    bedrooms: "1",
    bathrooms: "1",
    furnishing: "semi",
    availableFrom: "",
    preferredTenant: "any",
    amenities: [],
    
    // Job Fields
    jobTitle: "",
    company: "",
    jobType: "fulltime",
    salary: "",
    salaryType: "monthly",
    experience: "fresher",
    skills: [],
    
    // Food Fields
    foodType: "veg",
    serviceType: "tiffin",
    price: "",
    priceUnit: "monthly",
    deliveryAvailable: false,
    openingTime: "",
    closingTime: "",
    
    // Travel Fields
    travelType: "route",
    routeFrom: "",
    routeTo: "",
    busNumbers: "",
    fare: "",
    travelTime: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Areas in Chennai
  const areas = [
    "T. Nagar", "Velachery", "Adyar", "Porur", "Guindy", "Tambaram",
    "Anna Nagar", "KK Nagar", "Mylapore", "OMR", "ECR"
  ];

  // Amenities list (shortened for mobile)
  const amenities = [
    "WiFi", "AC", "Bed", "Table", "Parking", "Security"
  ];

  // Skills list (shortened for mobile)
  const skills = [
    "English", "Tamil", "MS Office", "Sales", "Driving", "Teaching"
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleArrayChange = (e, field, item) => {
    const checked = e.target.checked;
    setFormData(prev => {
      const newArray = checked 
        ? [...prev[field], item]
        : prev[field].filter(i => i !== item);
      return { ...prev, [field]: newArray };
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.contactName) newErrors.contactName = "Name required";
    if (!formData.contactPhone) newErrors.contactPhone = "Phone required";
    else if (!/^\d{10}$/.test(formData.contactPhone)) {
      newErrors.contactPhone = "10-digit number only";
    }

    if (postType === "room") {
      if (!formData.title) newErrors.title = "Title required";
      if (!formData.area) newErrors.area = "Area required";
      if (!formData.rent) newErrors.rent = "Rent required";
    }
    else if (postType === "job") {
      if (!formData.jobTitle) newErrors.jobTitle = "Job title required";
      if (!formData.company) newErrors.company = "Company name required";
      if (!formData.salary) newErrors.salary = "Salary required";
    }
    else if (postType === "food") {
      if (!formData.price) newErrors.price = "Price required";
      if (!formData.openingTime) newErrors.openingTime = "Opening time required";
      if (!formData.closingTime) newErrors.closingTime = "Closing time required";
    }
    else if (postType === "travel") {
      if (!formData.description) newErrors.description = "Description required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!postType) {
      alert("Please select a post type");
      return;
    }

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      console.log("Posted:", { type: postType, ...formData });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleNewPost = () => {
    setPostType("");
    setCurrentStep(1);
    setFormData({
      title: "", description: "", contactName: "", contactPhone: "",
      contactEmail: "", location: "", area: "",
      propertyType: "room", rent: "", deposit: "", bedrooms: "1",
      bathrooms: "1", furnishing: "semi", availableFrom: "",
      preferredTenant: "any", amenities: [],
      jobTitle: "", company: "", jobType: "fulltime",
      salary: "", salaryType: "monthly", experience: "fresher",
      skills: [], foodType: "veg", serviceType: "tiffin",
      price: "", priceUnit: "monthly", deliveryAvailable: false,
      openingTime: "", closingTime: "", travelType: "route",
      routeFrom: "", routeTo: "", busNumbers: "",
      fare: "", travelTime: ""
    });
    setErrors({});
    setSubmitSuccess(false);
  };

  const postTypes = [
    { id: "room", label: "Room", icon: "🏢", color: "bg-blue-500" },
    { id: "job", label: "Job", icon: "💼", color: "bg-green-500" },
    { id: "food", label: "Food", icon: "🍽️", color: "bg-orange-500" },
    { id: "travel", label: "Travel", icon: "🚌", color: "bg-purple-500" }
  ];

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 pt-20">
        <div className="max-w-sm w-full bg-white rounded-2xl shadow-xl p-6 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Posted Successfully!</h2>
          <p className="text-sm text-gray-600 mb-4">
            Your ad will be live after verification (within 24hrs).
          </p>
          <div className="space-y-2">
            <button onClick={() => navigate("/")} className="w-full py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium">Go Home</button>
            <button onClick={handleNewPost} className="w-full py-2.5 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium">Post Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-sans bg-gray-50 min-h-screen pt-16 sm:pt-20">
      {/* Simple Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 px-4">
        <h1 className="text-xl sm:text-2xl font-bold">Post Your Ad</h1>
        <p className="text-xs sm:text-sm opacity-90">Share with Chennai newcomers</p>
      </div>

      <div className="container mx-auto px-3 py-4 max-w-2xl">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-lg shadow-sm">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center flex-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep >= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              }`}>{step}</div>
              {step < 3 && <div className={`flex-1 h-0.5 mx-1 ${currentStep > step ? "bg-blue-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-4">
          
          {/* Step 1: Post Type */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-lg font-bold mb-3">What to post?</h2>
              <div className="grid grid-cols-2 gap-2">
                {postTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => { setPostType(type.id); setCurrentStep(2); }}
                    className={`p-3 rounded-lg border transition-all ${
                      postType === type.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className={`${type.color} w-8 h-8 rounded-lg flex items-center justify-center text-white text-lg mx-auto mb-1`}>
                      {type.icon}
                    </div>
                    <p className="text-xs font-medium">{type.label}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {currentStep === 2 && postType && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Enter Details</h2>

              {/* Room Form */}
              {postType === "room" && (
                <div className="space-y-3">
                  <input type="text" name="title" value={formData.title} onChange={handleChange}
                    placeholder="Title *" className={`w-full p-2.5 text-sm border rounded-lg ${errors.title ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.title && <p className="text-red-500 text-xs">{errors.title}</p>}

                  <select name="area" value={formData.area} onChange={handleChange}
                    className={`w-full p-2.5 text-sm border rounded-lg ${errors.area ? 'border-red-500' : 'border-gray-300'}`}>
                    <option value="">Select Area *</option>
                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                  {errors.area && <p className="text-red-500 text-xs">{errors.area}</p>}

                  <div className="grid grid-cols-2 gap-2">
                    <input type="number" name="rent" value={formData.rent} onChange={handleChange}
                      placeholder="Rent (₹) *" className={`p-2.5 text-sm border rounded-lg ${errors.rent ? 'border-red-500' : 'border-gray-300'}`} />
                    <input type="number" name="deposit" value={formData.deposit} onChange={handleChange}
                      placeholder="Deposit" className="p-2.5 text-sm border rounded-lg" />
                  </div>
                  {errors.rent && <p className="text-red-500 text-xs">{errors.rent}</p>}

                  <div className="grid grid-cols-2 gap-2">
                    <select name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      {[1,2,3].map(n => <option key={n} value={n}>{n} BHK</option>)}
                    </select>
                    <select name="furnishing" value={formData.furnishing} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="full">Full Furnished</option>
                      <option value="semi">Semi Furnished</option>
                      <option value="none">Unfurnished</option>
                    </select>
                  </div>

                  <div>
                    <p className="text-xs font-medium mb-1">Amenities:</p>
                    <div className="flex flex-wrap gap-2">
                      {amenities.map(item => (
                        <label key={item} className="flex items-center gap-1 text-xs">
                          <input type="checkbox" checked={formData.amenities.includes(item)}
                            onChange={(e) => handleArrayChange(e, "amenities", item)} className="accent-blue-600" />
                          {item}
                        </label>
                      ))}
                    </div>
                  </div>

                  <textarea name="description" value={formData.description} onChange={handleChange}
                    rows="2" placeholder="Description *" className="w-full p-2.5 text-sm border rounded-lg" />
                </div>
              )}

              {/* Job Form */}
              {postType === "job" && (
                <div className="space-y-3">
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange}
                    placeholder="Job Title *" className={`w-full p-2.5 text-sm border rounded-lg ${errors.jobTitle ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.jobTitle && <p className="text-red-500 text-xs">{errors.jobTitle}</p>}

                  <input type="text" name="company" value={formData.company} onChange={handleChange}
                    placeholder="Company *" className={`w-full p-2.5 text-sm border rounded-lg ${errors.company ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.company && <p className="text-red-500 text-xs">{errors.company}</p>}

                  <select name="area" value={formData.area} onChange={handleChange} className="w-full p-2.5 text-sm border rounded-lg">
                    <option value="">Select Area</option>
                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    <select name="jobType" value={formData.jobType} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="fulltime">Full Time</option>
                      <option value="parttime">Part Time</option>
                    </select>
                    <select name="experience" value={formData.experience} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="fresher">Fresher</option>
                      <option value="1year">1 Year</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input type="number" name="salary" value={formData.salary} onChange={handleChange}
                      placeholder="Salary *" className={`p-2.5 text-sm border rounded-lg ${errors.salary ? 'border-red-500' : 'border-gray-300'}`} />
                    <select name="salaryType" value={formData.salaryType} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="monthly">Per Month</option>
                      <option value="daily">Per Day</option>
                    </select>
                  </div>
                  {errors.salary && <p className="text-red-500 text-xs">{errors.salary}</p>}

                  <div>
                    <p className="text-xs font-medium mb-1">Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map(item => (
                        <label key={item} className="flex items-center gap-1 text-xs">
                          <input type="checkbox" checked={formData.skills.includes(item)}
                            onChange={(e) => handleArrayChange(e, "skills", item)} className="accent-blue-600" />
                          {item}
                        </label>
                      ))}
                    </div>
                  </div>

                  <textarea name="description" value={formData.description} onChange={handleChange}
                    rows="2" placeholder="Job Description *" className="w-full p-2.5 text-sm border rounded-lg" />
                </div>
              )}

              {/* Food Form */}
              {postType === "food" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <select name="foodType" value={formData.foodType} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="veg">Pure Veg</option>
                      <option value="nonveg">Non Veg</option>
                    </select>
                    <select name="serviceType" value={formData.serviceType} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="tiffin">Tiffin</option>
                      <option value="mess">Mess</option>
                      <option value="restaurant">Restaurant</option>
                    </select>
                  </div>

                  <select name="area" value={formData.area} onChange={handleChange} className="w-full p-2.5 text-sm border rounded-lg">
                    <option value="">Select Area</option>
                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    <input type="number" name="price" value={formData.price} onChange={handleChange}
                      placeholder="Price *" className={`p-2.5 text-sm border rounded-lg ${errors.price ? 'border-red-500' : 'border-gray-300'}`} />
                    <select name="priceUnit" value={formData.priceUnit} onChange={handleChange} className="p-2.5 text-sm border rounded-lg">
                      <option value="monthly">Per Month</option>
                      <option value="daily">Per Day</option>
                    </select>
                  </div>
                  {errors.price && <p className="text-red-500 text-xs">{errors.price}</p>}

                  <div className="grid grid-cols-2 gap-2">
                    <input type="time" name="openingTime" value={formData.openingTime} onChange={handleChange}
                      className={`p-2.5 text-sm border rounded-lg ${errors.openingTime ? 'border-red-500' : 'border-gray-300'}`} />
                    <input type="time" name="closingTime" value={formData.closingTime} onChange={handleChange}
                      className={`p-2.5 text-sm border rounded-lg ${errors.closingTime ? 'border-red-500' : 'border-gray-300'}`} />
                  </div>

                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="deliveryAvailable" checked={formData.deliveryAvailable} onChange={handleChange} className="accent-blue-600" />
                    Delivery Available
                  </label>
                </div>
              )}

              {/* Travel Form */}
              {postType === "travel" && (
                <div className="space-y-3">
                  <select name="travelType" value={formData.travelType} onChange={handleChange} className="w-full p-2.5 text-sm border rounded-lg">
                    <option value="route">Bus Route</option>
                    <option value="metro">Metro</option>
                    <option value="auto">Auto Fare</option>
                    <option value="tips">Travel Tips</option>
                  </select>

                  {(formData.travelType === "route" || formData.travelType === "train") && (
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" name="routeFrom" value={formData.routeFrom} onChange={handleChange}
                        placeholder="From" className="p-2.5 text-sm border rounded-lg" />
                      <input type="text" name="routeTo" value={formData.routeTo} onChange={handleChange}
                        placeholder="To" className="p-2.5 text-sm border rounded-lg" />
                    </div>
                  )}

                  {formData.travelType === "route" && (
                    <input type="text" name="busNumbers" value={formData.busNumbers} onChange={handleChange}
                      placeholder="Bus Numbers" className="w-full p-2.5 text-sm border rounded-lg" />
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" name="fare" value={formData.fare} onChange={handleChange}
                      placeholder="Fare (₹)" className="p-2.5 text-sm border rounded-lg" />
                    <input type="text" name="travelTime" value={formData.travelTime} onChange={handleChange}
                      placeholder="Time" className="p-2.5 text-sm border rounded-lg" />
                  </div>

                  <textarea name="description" value={formData.description} onChange={handleChange}
                    rows="2" placeholder="Description *" className="w-full p-2.5 text-sm border rounded-lg" />
                  {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Contact */}
          {currentStep === 3 && postType && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold">Contact Info</h2>
              
              <input type="text" name="contactName" value={formData.contactName} onChange={handleChange}
                placeholder="Your Name *" className={`w-full p-2.5 text-sm border rounded-lg ${errors.contactName ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.contactName && <p className="text-red-500 text-xs">{errors.contactName}</p>}

              <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange}
                placeholder="Phone Number *" className={`w-full p-2.5 text-sm border rounded-lg ${errors.contactPhone ? 'border-red-500' : 'border-gray-300'}`} />
              {errors.contactPhone && <p className="text-red-500 text-xs">{errors.contactPhone}</p>}

              <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange}
                placeholder="Email (Optional)" className="w-full p-2.5 text-sm border rounded-lg" />

              <input type="text" name="location" value={formData.location} onChange={handleChange}
                placeholder="Your Location" className="w-full p-2.5 text-sm border rounded-lg" />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-4 pt-3 border-t">
            {currentStep > 1 && (
              <button type="button" onClick={() => setCurrentStep(currentStep - 1)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm">
                ← Back
              </button>
            )}
            
            {currentStep < 3 ? (
              <button type="button" onClick={() => {
                if (currentStep === 1 && !postType) alert("Select post type");
                else setCurrentStep(currentStep + 1);
              }} className="ml-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
                Next →
              </button>
            ) : (
              <button type="submit" disabled={isSubmitting}
                className="ml-auto px-4 py-2 bg-green-600 text-white rounded-lg text-sm disabled:opacity-50">
                {isSubmitting ? "Posting..." : "Post Ad"}
              </button>
            )}
          </div>
        </form>

        {/* Simple Guidelines */}
        <div className="mt-4 bg-blue-50 rounded-lg p-3 text-xs">
          <p className="font-medium text-blue-800 mb-1">📋 Quick Tips:</p>
          <p>• Be honest with details • No fake posts • Free service</p>
        </div>
      </div>
    </div>
  );
};

export default Post;