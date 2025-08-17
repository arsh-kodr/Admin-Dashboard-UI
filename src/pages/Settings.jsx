import React, { useState } from "react";
import { Camera } from "lucide-react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      <div className="space-y-6 max-w-2xl">

        <div className="bg-white p-6 rounded-xl shadow-md space-y-4 border">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Profile</h3>

         
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <img
                src="https://via.placeholder.com/150"
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border"
              />
              <label className="absolute bottom-0 right-0 bg-blue-600 p-1 rounded-full text-white cursor-pointer">
                <Camera size={16} />
                <input type="file" className="hidden" />
              </label>
            </div>
            <p className="text-gray-600 text-sm">Upload a profile picture</p>
          </div>

          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4 border">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Account</h3>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Confirm Password</label>
            <input
              type="password"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4 border">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Preferences</h3>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Enable Notifications</span>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
                notifications ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                  notifications ? "translate-x-6" : ""
                }`}
              ></div>
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Dark Mode</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
                darkMode ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                  darkMode ? "translate-x-6" : ""
                }`}
              ></div>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 shadow-md transition">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
