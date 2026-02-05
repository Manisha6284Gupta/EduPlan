


import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState("Login");
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const userTypes = [
    { label: "Teacher", icon: <FaUserGraduate />, value: "/login" },
    { label: "Admin", icon: <FaChalkboardTeacher />, value: "/admin-login" },
  ];
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow">
      <div className="flex items-center gap-2">
    <img
      src="/logo.png"   
      alt="EduPlan Logo"
      className="w-8 h-8"
    />
    <h1 className="text-2xl font-bold text-blue-600">EduPlan</h1>
  </div>

      <ul className="hidden md:flex gap-6 text-gray-600">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/features">Features</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      {/* <div className="flex gap-3">
        <Link
          to="/login"
          className="px-4 py-2 border rounded"
        >
          Login
        </Link>

        <Link
          to="/signup/teacher"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Sign Up
        </Link>
      </div> */}
      <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-medium rounded-full border border-blue-700 shadow-md 
              hover:bg-blue-700 hover:shadow-lg focus:ring focus:ring-blue-300 transition-all duration-200"
          >
            {selectedUser} <FaChevronDown className="text-white" />
          </button>

          {dropdownOpen && (
            <ul className="absolute right-0 mt-2 w-48 bg-white text-gray-700 border border-gray-300 rounded-lg shadow-md divide-y">
              {userTypes.map((user) => (
                <li
                  key={user.value}
                  onClick={() => {
                    setSelectedUser(user.label);
                    navigate(user.value);
                    setDropdownOpen(false);
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-green-100 cursor-pointer transition"
                >
                  {user.icon} {user.label}
                </li>
              ))}
            </ul>
          )}
        </div>
    </nav>
  );
}

export default Navbar;
