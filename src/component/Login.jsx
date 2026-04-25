import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const navigate = useNavigate();
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const result = await axios.post("http://localhost:5000/customers/login", {
      email,
      password,
    });

    console.log(result);

    // Exact message check karo (with exclamation mark)
    if (result.data.message === "Login successful!") {  
      // Save login .............
      localStorage.setItem("isLoggedIn", "true");
      
      // User data bhi save karo
      if (result.data.user) {
        localStorage.setItem("user", JSON.stringify(result.data.user));
      }
      
      toast.success("Login successful!");
      navigate("/Dash");
    } else {
      toast.error("Invalid email or password");
    }
  } catch (err) {
    console.error("Login error:", err);
    toast.warn("Something went wrong. Please try again.");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <img
        src="image1.jpg"
        alt="background"
        className="h-screen w-screen object-cover absolute top-0 left-0 -z-10"
      />

      <div className="bg-[#f565be]/50  backdrop-blur-lg p-8 sm:p-8 rounded-lg shadow-md w-full max-w-md sm:max-w-md md-w-lg lg:max-xl">
        <h2 className="text-xl lg:text-3xl font-serif text-center mb-6 text-black">
          LOGIN
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm sm:text-base lg:text-lg font-medium text-black mb-1"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your Email"
              className=" placeholder:text-xl w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="off"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm sm:text-base lg:text-lg font-medium text-black mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter password"
              className=" placeholder:text-xl w-full px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black pr-10"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="off"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-11 cursor-pointer text-black"
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md hover:bg-[#3a3737] transition text-sm sm:text-base"
          >
            Login
          </button>
            </form>
          

        <p className="text-sm sm:text-sm text-center text-black mt-4">
          Don't have an account?{" "}
          <Link to="/" className="text-[#67d4f8] hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
