import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post("http://localhost:5000/customers/signup", {
        name,
        email,
        password,
      });
      console.log("Signup success:", result.data);
      navigate("/Login");
    } catch (err) {
      console.error("Signup error:", err);
      toast.error("Signup failed. ");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background image */}
      <img
        src="image1.jpg"
        alt="background"
        className="h-screen w-screen object-cover absolute top-0 left-0 -z-10"
      />

      {/* Card */}
      <div className="bg-[#f565be]/60 backdrop-blur-lg p-6 sm:p-8 rounded-lg shadow-md w-full max-w-md sm:max-w-lg md:max-w-xl">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-center mb-6 text-black">
          SIGNUP
        </h2>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm sm:text-base lg:text-xl font-medium text-black mb-1"
            >
              User name
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter Username"
              className="w-full placeholder:text-xl px-3 sm:px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm sm:text-base lg:text-xl font-medium text-black mb-1"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your Email"
              className="w-full placeholder:text-xl px-3 sm:px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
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
              className="block text-sm sm:text-base lg:text-xl font-medium text-black mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter password"
              className=" w-full placeholder:text-xl px-3 sm:px-4 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black "
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-12 cursor-pointer text-black"
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md hover:bg-[#3a3737] transition text-sm sm:text-base"
          >
            Signup
          </button>
        </form>

        <p className="text-xs sm:text-sm text-center text-black mt-4">
          Already have an account?{" "}
          <Link to="/Login" className="text-[#67d4f8] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Home;
