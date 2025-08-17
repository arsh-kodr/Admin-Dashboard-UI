import React, { useState, useRef, useEffect } from "react";
import { Bell, Search, Menu, ChevronDown, LogOut, Settings, User } from "lucide-react";

const Header = ({ onMenuClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm border-b">
  
      <div className="flex items-center gap-4">

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          onClick={onMenuClick}
        >
          <Menu size={22} className="text-gray-700" />
        </button>

        {/* Search Bar */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-72 pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
      </div>

      {/* RIGHT: Notifications + User */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded-lg transition"
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="User avatar"
              className="rounded-full w-9 h-9"
            />
            <span className="hidden md:block font-medium text-gray-700">
              John Doe
            </span>
            <ChevronDown size={18} className="text-gray-500" />
          </button>

          
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <a
                href="#profile"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                <User size={16} /> Profile
              </a>
              <a
                href="#settings"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                <Settings size={16} /> Settings
              </a>
              <hr className="my-1" />
              <a
                href="#logout"
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-gray-100 transition"
              >
                <LogOut size={16} /> Logout
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
