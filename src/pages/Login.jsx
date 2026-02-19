import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    // Find user with matching email and password
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Store current user session
      localStorage.setItem("currentUser", JSON.stringify({
        name: user.name,
        email: user.email
      }));
      
      alert(`Welcome back, ${user.name}! 🎉`);
      navigate("/"); // Go to home page
    } else {
      alert("Invalid email or password! Please try again or register.");
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1508057198894-247b23fe5ade')",
        }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl 
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-white">

        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back to V2C
        </h1>

        <p className="text-center text-gray-300 mb-6 text-sm">
          Continue Your Chennai Journey
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="w-full px-4 py-2 rounded-lg bg-black/50 
            border border-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-lg bg-black/50 
            border border-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-orange-600 
            hover:bg-orange-700 transition font-semibold"
          >
            Login to V2C
          </button>

          <p className="text-center text-sm text-gray-300">
            New to Chennai?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-orange-400 cursor-pointer hover:underline"
            >
              Create Account
            </span>
          </p>

          <p className="text-center text-xs text-gray-400 mt-2">
            Demo: test@email.com / password123
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;