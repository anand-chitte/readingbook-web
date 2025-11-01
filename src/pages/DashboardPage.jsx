import React from "react";
import {
  Users,
  Gauge,
  TrendingUp,
  TrendingDown,
  LayoutDashboard,
  Clock,
  FileText,
  ChevronRight,
} from "lucide-react";

// --- Reusable Stat Card Component (KPI) ---
const StatCard = ({ title, value, change, icon: Icon, color }) => {
  const isPositive = change > 0;
  const changeColor = isPositive
    ? "text-green-600 bg-green-100"
    : "text-red-600 bg-red-100";

  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between transition-shadow duration-300 hover:shadow-xl">
      <div className="flex flex-col">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>

        <div className="flex items-center text-xs mt-2">
          <span
            className={`px-2 py-0.5 rounded-full font-semibold flex items-center ${changeColor}`}
          >
            {isPositive ? (
              <TrendingUp size={14} className="mr-1" />
            ) : (
              <TrendingDown size={14} className="mr-1" />
            )}
            {Math.abs(change)}%
          </span>
          <span className="ml-2 text-gray-500">vs last month</span>
        </div>
      </div>
      <div className={`p-3 rounded-full ${color}`}>
        <Icon size={28} className="text-white" />
      </div>
    </div>
  );
};
// ------------------------------------------

const DashboardPage = () => {
  // Mock Data for KPIs
  const kpiData = [
    {
      title: "Total Consumers",
      value: "12,450",
      change: 4.5,
      icon: Users,
      color: "bg-indigo-500",
    },
    {
      title: "Active Meters",
      value: "11,900",
      change: 2.1,
      icon: Gauge,
      color: "bg-green-500",
    },
    {
      title: "Avg. Monthly Reading",
      value: "85.2 kWh",
      change: -1.2,
      icon: FileText,
      color: "bg-yellow-500",
    },
    {
      title: "Pending Readings",
      value: "450",
      change: 0.5,
      icon: Clock,
      color: "bg-red-500",
    },
  ];

  // Mock data for a simple Recent Activity list
  const recentActivity = [
    {
      meterId: "M50123",
      consumer: "Alice Smith",
      reading: "150 kWh",
      time: "5 mins ago",
    },
    {
      meterId: "M50456",
      consumer: "Bob Johnson",
      reading: "92 kWh",
      time: "1 hour ago",
    },
    {
      meterId: "M50789",
      consumer: "Charlie Brown",
      reading: "210 kWh",
      time: "2 hours ago",
    },
    {
      meterId: "M51011",
      consumer: "Diana Prince",
      reading: "78 kWh",
      time: "3 hours ago",
    },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 flex items-center">
        <LayoutDashboard size={28} className="mr-3 text-indigo-600" /> Dashboard
        Overview
      </h1>

      {/* 1. KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((data, index) => (
          <StatCard key={index} {...data} />
        ))}
      </div>

      {/* 2. Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Main Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Reading Trend (Last 6 Months)
          </h2>
          <div className="h-64 bg-gray-50 flex items-center justify-center border border-dashed rounded-lg text-gray-400">
            {/* This area is ready for a real Line Chart component (e.g., Recharts, Nivo) */}
            Line Chart Visualization Placeholder
          </div>
        </div>

        {/* Right Side: Recent Readings/Activity */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Recent Readings
            </h2>
            <a
              href="/reading"
              className="text-sm text-indigo-600 flex items-center hover:text-indigo-700"
            >
              View All <ChevronRight size={16} className="ml-1" />
            </a>
          </div>

          <ul className="divide-y divide-gray-100">
            {recentActivity.map((activity, index) => (
              <li
                key={index}
                className="py-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    Meter ID: {activity.meterId}
                  </p>
                  <p className="text-sm text-gray-500">
                    Consumer: {activity.consumer}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-indigo-600">
                    {activity.reading}
                  </p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
