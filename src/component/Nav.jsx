import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoLogOut } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { toast } from "react-toastify";

function Nav() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    toast.success('Logout Successfuly')
    localStorage.removeItem("isLoggedIn");
    navigate("/Login", { replace: true });
  };

  return (
    <>
      {/* Hamburger button (mobile only) */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 z-50 text-3xl text-black"
      >
        {open ? <RxCross2 /> : <GiHamburgerMenu />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-[#f4dcdc] text-black flex flex-col shadow-lg transform transition-transform duration-400 z-40
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="px-4 py-4 border-b border-black flex justify-center">
          <img src="logo.jpg" className="h-20 w-40 object-contain" alt="Logo" />
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-4 font-semibold">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-b-full transition ${
                isActive ? "bg-red-500 text-white" : "hover:bg-red-400"
              }`
            }
            onClick={() => setOpen(false)} 
          >
            Home
          </NavLink>

          <NavLink
            to="Dash"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-b-full transition ${
                isActive ? "bg-red-500 text-white" : "hover:bg-red-400"
              }`
            }
            onClick={() => setOpen(false)}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="Order"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-b-full transition ${
                isActive ? "bg-red-500 text-white" : "hover:bg-red-400"
              }`
            }
            onClick={() => setOpen(false)}
          >
            Orders
          </NavLink>
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-18 py-3 rounded-3xl mb-2 font-extrabold bg-red-600 text-black hover:bg-red-400 transition"
        >
          <IoLogOut /> Logout
        </button>
      </div>
    </>
  );
}

export default Nav;
