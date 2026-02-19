import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = existingUsers.some(user => user.email === formData.email);

    if (userExists) {
      alert("Email already registered! Please login.");
      navigate("/login");
      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      registeredAt: new Date().toISOString()
    };

    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("🎉 Registration Successful! Please login to continue.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 pt-20 md:pt-24">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1508057198894-247b23fe5ade')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80" />
      </div>

      {/* Register Card - Perfectly Centered with Navbar Spacing */}
      <div className="relative z-10 w-full max-w-sm mx-auto">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl p-5">
          
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="text-xl font-bold text-white mb-1">
              Join <span className="text-orange-400">V2C</span>
            </h1>
            <p className="text-xs text-gray-300">
              Start Your Chennai Journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-3">

            {/* Full Name Field */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className={`w-full px-3 py-2 rounded-lg bg-black/40 text-sm
                  border ${errors.name ? 'border-red-500' : 'border-gray-600'} 
                  focus:ring-1 focus:ring-orange-500 focus:border-transparent 
                  outline-none text-white placeholder:text-gray-500 transition-all`}
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <p className="text-red-400 text-[10px] mt-0.5 ml-1">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className={`w-full px-3 py-2 rounded-lg bg-black/40 text-sm
                  border ${errors.email ? 'border-red-500' : 'border-gray-600'} 
                  focus:ring-1 focus:ring-orange-500 focus:border-transparent 
                  outline-none text-white placeholder:text-gray-500 transition-all`}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-400 text-[10px] mt-0.5 ml-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className={`w-full px-3 py-2 rounded-lg bg-black/40 text-sm
                    border ${errors.password ? 'border-red-500' : 'border-gray-600'} 
                    focus:ring-1 focus:ring-orange-500 focus:border-transparent 
                    outline-none text-white placeholder:text-gray-500 pr-8 transition-all`}
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 text-xs transition-colors"
                >
                  {showPassword ? "👁️" : "🔒"}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-[10px] mt-0.5 ml-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className={`w-full px-3 py-2 rounded-lg bg-black/40 text-sm
                    border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-600'} 
                    focus:ring-1 focus:ring-orange-500 focus:border-transparent 
                    outline-none text-white placeholder:text-gray-500 pr-8 transition-all`}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 text-xs transition-colors"
                >
                  {showConfirmPassword ? "👁️" : "🔒"}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-400 text-[10px] mt-0.5 ml-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-1.5">
              <input
                type="checkbox"
                id="terms"
                className="mt-0.5 w-3 h-3 accent-orange-500"
                required
              />
              <label htmlFor="terms" className="text-[10px] text-gray-300">
                I agree to Terms & Privacy
              </label>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-gradient-to-r 
                from-orange-500 to-orange-600 hover:from-orange-600 
                hover:to-orange-700 transition-all duration-300 
                font-medium text-white text-sm shadow-md hover:shadow-lg
                hover:scale-[1.02] active:scale-[0.98]"
            >
              Create Account
            </button>

            {/* Login Link */}
            <p className="text-center text-xs text-gray-300">
              Already have account?{" "}
              <Link
                to="/login"
                className="text-orange-400 font-medium hover:text-orange-300 hover:underline transition-all"
              >
                Login
              </Link>
            </p>

          </form>

          {/* Demo Note */}
          <div className="mt-3 p-2 bg-white/5 rounded-lg border border-white/10">
            <p className="text-[9px] text-gray-400 text-center">
              Password: 6+ characters
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;