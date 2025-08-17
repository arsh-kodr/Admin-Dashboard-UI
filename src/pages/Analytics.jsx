import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const trafficData = [
  { day: "Mon", visits: 200 },
  { day: "Tue", visits: 400 },
  { day: "Wed", visits: 350 },
  { day: "Thu", visits: 500 },
  { day: "Fri", visits: 600 },
  { day: "Sat", visits: 700 },
  { day: "Sun", visits: 300 },
];

const conversionData = [
  { month: "Jan", conversions: 50 },
  { month: "Feb", conversions: 80 },
  { month: "Mar", conversions: 65 },
  { month: "Apr", conversions: 90 },
];

const Analytics = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h2 className="text-2xl font-bold">Analytics</h2>

      {/* Traffic Line Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="mb-4 text-lg font-semibold">Website Traffic</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="visits" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Conversion Bar Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="mb-4 text-lg font-semibold">Monthly Conversions</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={conversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="conversions" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
