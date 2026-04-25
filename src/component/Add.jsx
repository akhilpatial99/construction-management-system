import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Add() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name must contain only letters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    // Clean data
    const data = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      orders: []
    };

    try {
     
      const res = await axios.post(
  "http://localhost:5000/customers/",
  data
);

      console.log(" Customer Added:", res.data);
      
      // Show success message
      toast.success("Customer added successfully!", {
        position: "top-right",
        autoClose: 3000
      });
      
      // Navigate to orders page
      navigate("/Order");

    } catch (error) {
      console.log(" API Error:", error);
      
      // Better error messages
      if (error.code === 'ERR_NETWORK') {
        toast.error("Cannot connect to server. Please check if backend is running.");
      } else if (error.response) {
        // Server responded with error
        console.log("Error Response:", error.response.data);
        console.log("Error Status:", error.response.status);
        
        if (error.response.status === 400) {
          toast.error(error.response.data?.message || "Bad request. Please check your input.");
        } else if (error.response.status === 404) {
          toast.error("API endpoint not found. Please check the URL.");
        } else if (error.response.status === 500) {
          toast.error("Server error. Please try again later.");
        } else {
          toast.error(`Error: ${error.response.data?.message || "Something went wrong"}`);
        }
      } else if (error.request) {
        // Request made but no response
        toast.error("No response from server. Please check your connection.");
      } else {
        // Something else happened
        toast.error("Error: " + error.message);
      }
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4">

      {/* Background */}
      <img
        src="image3.jpg"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Title */}
      <div className="bg-[#f6e1e1]/80 backdrop-blur-3xl shadow-lg rounded-xl p-5 mb-6 w-full sm:w-2/3 md:w-1/2 lg:w-1/3">
        <h1 className="font-bold text-xl text-center">
          ADD YOUR CUSTOMERS
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#e3bcd6]/40 backdrop-blur-2xl shadow-lg rounded-xl p-6 w-full sm:w-2/3 md:w-1/2 lg:w-1/3 space-y-4"
      >

        {/* Name */}
        <div>
          <label className="block mb-2 font-semibold">Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter Name"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-semibold">Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-semibold">Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
            placeholder="Enter Phone"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="block mb-2 font-semibold">Address</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            type="text"
            placeholder="Enter Address"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-3 pt-4">
          <button
            type="submit"
            className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-500 transition duration-200"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={() => navigate("/Dash")}
            className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-400 transition duration-200"
          >
            Back
          </button>
        </div>

      </form>
    </div>
  );
}

export default Add;