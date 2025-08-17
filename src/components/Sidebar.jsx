import React from "react";
import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  BarChart2,
  Settings,
  X,
} from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const links = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={18} /> },
    { name: "Users", path: "/users", icon: <Users size={18} /> },
    { name: "Products", path: "/products", icon: <ShoppingBag size={18} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart2 size={18} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <>
      {/* Overlay (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

  
      <aside
        className={`fixed md:static top-0 left-0 h-full bg-gray-900 text-white flex flex-col transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0 md:w-64"}`}
      >
       
        <div className="flex items-center justify-between p-5 border-b border-gray-700">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <button className="md:hidden" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        
        <nav className="flex flex-col gap-3 p-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)} 
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`
              }
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
