import React from "react";
import { IoMdAdd } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <img
        src="image1.jpg"
        alt="background"
        className="absolute top-0 left-0 h-screen w-screen object-cover -z-10"
      />

      {/* Content */}
      <div className="flex flex-col p-4 sm:p-6 pt-20 md:pt-24 lg:ml-64 md:ml-60">
        <div className="bg-[#f4cdcd]/80 backdrop-blur-md shadow-lg rounded-xl p-4 sm:p-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4">
            <h1 className="font-bold text-lg sm:text-xl md:text-2xl text-black text-center sm:text-left w-full">
              ADD YOUR CUSTOMERS
            </h1>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 sm:gap-4">
              <button
                onClick={() => navigate("/Login")}
                className="bg-black text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-700 transition w-full sm:w-auto"
              >
                Back
              </button>

              <NavLink
                to="/Add"
                className="flex items-center justify-center gap-2 bg-red-500 px-6 py-2 rounded-lg font-semibold hover:bg-red-400 transition text-white w-full sm:w-auto"
              >
                ADD CUSTOMER
                <IoMdAdd className="text-lg" />
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
