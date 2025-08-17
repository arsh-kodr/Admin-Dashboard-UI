
import { DollarSign, Users, ShoppingBag, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";


const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6000 },
  { month: "Jun", revenue: 7000 },
];

const ordersData = [
  { month: "Jan", orders: 200 },
  { month: "Feb", orders: 180 },
  { month: "Mar", orders: 250 },
  { month: "Apr", orders: 300 },
  { month: "May", orders: 280 },
  { month: "Jun", orders: 320 },
];

const usersData = [
  { name: "Admins", value: 10 },
  { name: "Editors", value: 30 },
  { name: "Customers", value: 60 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

const Dashboard = () => {
  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
   
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Revenue</p>
            <h2 className="text-2xl font-bold">$12,340</h2>
          </div>
          <DollarSign className="text-green-500" size={32} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Users</p>
            <h2 className="text-2xl font-bold">1,245</h2>
          </div>
          <Users className="text-blue-500" size={32} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Orders</p>
            <h2 className="text-2xl font-bold">856</h2>
          </div>
          <ShoppingBag className="text-purple-500" size={32} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Active Sessions</p>
            <h2 className="text-2xl font-bold">97</h2>
          </div>
          <Activity className="text-red-500" size={32} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  
        <div className="bg-white p-6 rounded-xl shadow-md lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">User Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={usersData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {usersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Bar Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4">Orders Per Month</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ordersData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="orders" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border-b">User</th>
              <th className="p-2 border-b">Action</th>
              <th className="p-2 border-b">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-50">
              <td className="p-2 border-b">John Doe</td>
              <td className="p-2 border-b">Placed an order</td>
              <td className="p-2 border-b">Aug 15, 2025</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="p-2 border-b">Jane Smith</td>
              <td className="p-2 border-b">Signed up</td>
              <td className="p-2 border-b">Aug 14, 2025</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="p-2 border-b">Mike Johnson</td>
              <td className="p-2 border-b">Added a product</td>
              <td className="p-2 border-b">Aug 13, 2025</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
