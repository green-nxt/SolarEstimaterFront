// src/pages/Dashboard.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";
import {
  FaBolt,
  FaThermometerHalf,
  FaMapMarkerAlt,
  FaDollarSign,
} from "react-icons/fa";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch real monthly data
  useEffect(() => {
    const fetchMonthlyData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("authToken");
        const response = await axios.get(
          "http://localhost:8080/generation/monthly",
          {
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
              "Access-Control-Allow-Methods":
                "GET,PUT,POST,DELETE,PATCH,OPTIONS",
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            timeout: 15000,
          }
        );

        console.log("📊 Monthly API Response:", response.data);

        // Adjust mapping if your backend sends a different format
        setMonthlyData(
          response.data.map((item) => ({
            month: item.month || item.label || "N/A",
            production: item.production || item.totalEnergy || 0,
            savings: item.savings || item.totalSavings || 0,
          }))
        );
      } catch (error) {
        console.error("Error fetching monthly data:", error);
        alert("⚠️ Failed to fetch monthly generation data.");
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlyData();
  }, []);

  // ✅ Static daily data (mock)
  const dailyData = [
    { time: "06:00", value: 0 },
    { time: "08:00", value: 3 },
    { time: "10:00", value: 6 },
    { time: "12:00", value: 8 },
    { time: "14:00", value: 7.5 },
    { time: "16:00", value: 6 },
    { time: "18:00", value: 3 },
    { time: "20:00", value: 0.5 },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Solar Energy Dashboard</h1>
        <p className="text-gray-600">
          Monitor your solar energy production and manage your electricity bills
        </p>

        {/* Tabs */}
        <div className="flex mt-4 space-x-6 border-b">
          <button
            className={`pb-2 ${
              activeTab === "overview"
                ? "border-b-2 border-yellow-500 font-semibold"
                : ""
            }`}
            onClick={() => setActiveTab("overview")}
          >
            ⚡ Energy Overview
          </button>
          <button
            className={`pb-2 ${
              activeTab === "billing"
                ? "border-b-2 border-yellow-500 font-semibold"
                : ""
            }`}
            onClick={() => setActiveTab("billing")}
          >
            💳 Billing
          </button>
        </div>
      </div>

      {/* ========== ENERGY OVERVIEW TAB ========== */}
      {activeTab === "overview" && (
        <>
          {/* Top Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {[
              {
                icon: <FaBolt className="text-yellow-500" />,
                title: "Current Production",
                value: "7.2 kWh",
                note: "72% of 10 kWh daily goal",
              },
              {
                icon: <FaThermometerHalf className="text-red-500" />,
                title: "Temperature",
                value: "24°C",
                note: "Optimal range: 20-25°C",
              },
              {
                icon: <FaMapMarkerAlt className="text-blue-500" />,
                title: "Location",
                value: "Surat, India",
                note: "☀️ Peak sun hours: 6.2h",
              },
              {
                icon: <FaDollarSign className="text-green-500" />,
                title: "Today's Savings",
                value: "₹320",
                note: "+15% from yesterday",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-5 bg-white rounded-xl shadow-md backdrop-blur-md transition-transform hover:scale-105 hover:shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  {card.icon}
                  <h3 className="font-semibold">{card.title}</h3>
                </div>
                <p className="text-xl font-bold mt-2">{card.value}</p>
                <p className="text-sm text-gray-500">{card.note}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Daily Chart */}
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">Today's Production</h3>
              <p className="text-sm text-gray-500 mb-4">
                Real-time energy generation throughout the day
              </p>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#f6ad55"
                    fill="#fbd38d"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Chart (Real API Data) */}
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">Monthly Overview</h3>
              <p className="text-sm text-gray-500 mb-4">
                Production and savings trends (Real Data)
              </p>
              {loading ? (
                <p className="text-gray-500 text-center py-6">
                  Loading data...
                </p>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="production"
                      stroke="#16a34a"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="savings"
                      stroke="#2563eb"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">This Month</h3>
              <p>
                Total Production: <span className="font-bold">890 kWh</span>
              </p>
              <p>
                Total Savings:{" "}
                <span className="font-bold text-green-600">$356</span>
              </p>
              <p>
                Avg Daily Production:{" "}
                <span className="font-bold">29.7 kWh</span>
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">Environmental Impact</h3>
              <p>
                CO₂ Saved: <span className="font-bold">356 lbs</span>
              </p>
              <p>
                Trees Equivalent: <span className="font-bold">7 trees</span>
              </p>
              <p>
                Miles Offset: <span className="font-bold">623 miles</span>
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">System Status</h3>
              <p>
                System Health:{" "}
                <span className="text-green-600 font-bold">Excellent</span>
              </p>
              <p>
                Last Maintenance: <span className="font-bold">2 weeks ago</span>
              </p>
              <p>
                Next Check: <span className="font-bold">In 6 weeks</span>
              </p>
            </div>
          </div>
        </>
      )}

      {/* ========== BILLING TAB ========== */}
      {activeTab === "billing" && (
        <div className="space-y-6">
          {/* Top Billing Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">Current Bill Status</h3>
              <p className="text-green-600 text-xl font-bold">Credit $60.86</p>
              <p className="text-gray-500 text-sm">Due 15/02/2025</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">Total Savings</h3>
              <p className="text-xl font-bold">$89.00</p>
              <p className="text-gray-500 text-sm">From 890 kWh produced</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">Grid Usage</h3>
              <p className="text-xl font-bold">$28.14</p>
              <p className="text-gray-500 text-sm">234.5 kWh from grid</p>
            </div>
          </div>

          {/* Current Bill Details */}
          <div className="p-5 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Current Bill - January 2025</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <p>
                  <strong>Grid Usage:</strong> 234.5 kWh × $0.12 = $28.14
                </p>
              </div>
              <div>
                <p>
                  <strong>Solar Credit:</strong> 890 kWh × $0.1 = -$89.00
                </p>
              </div>
            </div>
            <p className="mt-3 text-green-600 font-bold text-lg">
              Net Credit: $60.86
            </p>
          </div>

          {/* Past Invoices */}
          <div className="p-5 bg-white rounded-xl shadow-md overflow-x-auto">
            <h3 className="font-semibold mb-2">Past Invoices</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-2">Invoice ID</th>
                  <th>Period</th>
                  <th>Grid Cost</th>
                  <th>Solar Credit</th>
                  <th>Net Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td>INV-2025-001</td>
                  <td>Dec 2024</td>
                  <td>$45.67</td>
                  <td>- $78.33</td>
                  <td className="text-green-600">Credit $32.66</td>
                  <td>Credit</td>
                </tr>
                <tr className="border-b">
                  <td>INV-2024-012</td>
                  <td>Nov 2024</td>
                  <td>$52.30</td>
                  <td>- $85.20</td>
                  <td className="text-green-600">Credit $32.90</td>
                  <td>Credit</td>
                </tr>
                <tr className="border-b">
                  <td>INV-2024-011</td>
                  <td>Oct 2024</td>
                  <td>$38.95</td>
                  <td>- $72.45</td>
                  <td className="text-green-600">Credit $33.50</td>
                  <td>Credit</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">6-Month Summary</h3>
              <p>Total Grid Costs: $287.57</p>
              <p>Total Solar Credits: -$419.38</p>
              <p className="text-green-600 font-bold">Net Savings: $131.81</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">Payment Information</h3>
              <p>Auto-Pay: Enabled</p>
              <p>Payment Method: **** 4532</p>
              <p>Next Bill Date: Feb 15 2025</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
