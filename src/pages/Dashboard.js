// src/pages/Dashboard.js
import React, { useState, useEffect } from "react";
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
  FaRupeeSign,
} from "react-icons/fa";
import { getGeneration, getGenerationByDate, getGenerationStats, getDailyProduction, getAllPlants } from "../api/axios";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentMonth] = useState(new Date().getMonth());
  const [dailyData, setDailyData] = useState({
    production: 0,
    current: 0
  });
  const [statsData, setStatsData] = useState({
    capacity: 0,
    currentProduction: 0,
    totalSavings: 0,
    treeImpact: 0,
    co2Emission: 0,
    generationToday: 0,
    savingsToday: 0
  });
  
  const [plantLocation, setPlantLocation] = useState({
    city: "Loading...",
    state: "Please wait",
  });

  // Fetch plant location
  useEffect(() => {
    const fetchPlantLocation = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          throw new Error("No authentication token found");
        }
        const response = await getAllPlants(token);
        console.log('Plant API Response:', response);
        if (response.data && response.data.body && response.data.body.length > 0) {
          const plant = response.data.body[0]; // Get first plant from body array
          console.log('Plant data:', plant);
          const cityName = plant.address?.city ? plant.address.city.charAt(0).toUpperCase() + plant.address.city.slice(1) : "Not Available";
          const countryName = plant.address?.country || "Location Unknown";
          setPlantLocation({
            city: cityName,
            state: countryName
          });
        }
      } catch (error) {
        console.error("Error fetching plant location:", error);
        setPlantLocation({
          city: "Error",
          state: "Could not load location"
        });
      }
    };

    fetchPlantLocation();
  }, []);

  // Fetch daily production data
  useEffect(() => {
    const fetchDailyData = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          throw new Error("No authentication token found");
        }
        const response = await getDailyProduction(token);
        console.log('Daily production response:', response.data);
        console.log('Daily production body:', response.data?.body);
        console.log('Energy value:', response.data?.body?.energy);
        console.log('Current production value:', response.data?.body?.currentProduction);
        
        if (response.data && response.data.body) {
          setDailyData({
            production: Number(response.data.body.energy) || 0,
            current: Number(response.data.body.currentProduction) || 0
          });
        }
      } catch (error) {
        console.error("Error fetching daily production:", error);
      }
    };

    fetchDailyData();
    // Refresh daily data every minute
    const intervalId = setInterval(fetchDailyData, 60000);
    return () => clearInterval(intervalId);
  }, []);

  // Fetch stats data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          throw new Error("No authentication token found");
        }
        console.log('Starting stats fetch...');
        const response = await getGenerationStats(token);
        console.log('Stats API Response:', response.data);
        
        if (response.data && response.data.body) {
          const statsBody = response.data.body;
          console.log('Processing stats data:', statsBody);
          
          setStatsData({
            capacity: statsBody.capacity || 0,
            currentProduction: statsBody.currentProduction || 0,
            totalSavings: statsBody.totalSavings || 0,
            treeImpact: statsBody.treeImpact || 0,
            co2Emission: statsBody.co2Emission || 0,
            generationToday: statsBody.generationToday || 0,
            savingsToday: statsBody.savingsToday || 0
          });
          console.log('Stats data updated successfully');
        } else {
          console.error('Invalid API response structure:', response);
          throw new Error('Invalid API response structure');
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
        console.error("Error details:", {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        });
      }
    };

    fetchStats();
    const intervalId = setInterval(fetchStats, 60000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const fetchMonthlyData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("authToken");
        
        if (!token) {
          throw new Error("No authentication token found. Please log in again.");
        }

        console.log("Fetching monthly data with token:", token.substring(0, 10) + "...");
    
        const currentDate = new Date();
        const monthlyDataArray = [];
      
        for (let i = 11; i >= 0; i--) {
          const targetDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
          const formattedDate = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-01`;
          
          try {
            const response = await getGenerationByDate("month", token, formattedDate);
            if (response.data.body && response.data.body.success !== false) {
              monthlyDataArray.push({
                date: formattedDate,
                data: response.data.body
              });
            }
          } catch (error) {
            console.warn(`Failed to fetch data for ${formattedDate}:`, error.message);
          }
        }
        
        console.log("Monthly generation data received for all months:", monthlyDataArray);
        const monthlyGen = monthlyDataArray[11]?.data || {}; // Current month's data for backward compatibility
        
        const months = [
          'Jan', 'Feb', 'Mar', 'April', 'May', 'June',
          'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const processedData = months.map((month, index) => {
          const monthData = monthlyDataArray.find(item => {
            const itemDate = new Date(item.date);
            return itemDate.getMonth() === index;
          });

          return {
            month: month,
            production: monthData ? Number(monthData.data.energy || 0) : 0,
            isRealData: !!monthData 
          };
        });
        console.log("Processed data:", processedData);
        setMonthlyData(processedData);
      } catch (error) {
        console.error("Error fetching monthly data:", error);
        const errorMessage = error.response?.data?.message || error.message || "Failed to fetch monthly generation data";
        alert(`⚠️ ${errorMessage}`);
        
        if (error.response?.status === 401 || error.message.includes("token")) {
          localStorage.removeItem("authToken");
          window.location.href = "/login";
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlyData();
  }, []);

  const dailyChartData = [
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
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
          Solar Energy Dashboard
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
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
                title: "Daily Production",
                value: `${Number(dailyData.production || 0).toFixed(2)} kWh`,
                note: `Current: ${Number(dailyData.current || 0).toFixed(2)} kW`,
              },
              {
                icon: <FaBolt className="text-orange-500" />,
                title: "Capacity",
                value: `${statsData.capacity.toFixed(2)} kWH`,
                note: "Maximum system capacity",
              },
              {
                icon: <FaMapMarkerAlt className="text-blue-500" />,
                title: "Location",
                value: plantLocation.city,
                note: plantLocation.state,
              },
              {
              icon: <FaRupeeSign className="text-green-500" />,
              title: "Today's Savings",
              value: `₹${statsData.savingsToday.toFixed(2)}`,
              note: `Total: ₹${statsData.totalSavings.toFixed(2)}`,
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-2xl shadow-lg backdrop-blur-md transition-all duration-300 
                          hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br from-white to-gray-50
                          border border-gray-100"
              >
                <div className="flex items-center space-x-3 mb-1">
                  <div className="text-xl p-2 rounded-lg bg-gray-50">{card.icon}</div>
                  <h3 className="font-semibold text-gray-800">{card.title}</h3>
                </div>
                <p className="text-2xl font-bold mt-3 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {card.value}
                </p>
                <p className="text-sm text-gray-500 mt-2 font-medium">{card.note}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Daily Chart */}
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl">
              <h3 className="font-semibold text-xl mb-2 text-gray-800">Today's Production</h3>
              <p className="text-sm text-gray-500 mb-6">
                Real-time energy generation throughout the day
              </p>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={dailyChartData}>
                  <defs>
                    <linearGradient id="dailyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f6ad55" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f6ad55" stopOpacity={0.3}/>
                    </linearGradient>
                    <linearGradient id="dailyGradientArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbd38d" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#fbd38d" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="time" 
                         tick={{ fill: '#666' }} 
                         axisLine={{ stroke: '#f0f0f0' }}
                         tickLine={{ stroke: '#f0f0f0' }} />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="natural"
                    dataKey="value"
                    stroke="url(#dailyGradient)"
                    fill="url(#dailyGradientArea)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Chart (Real API Data) */}
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl">
              <h3 className="font-semibold text-xl mb-2 text-gray-800">Monthly Overview</h3>
              <p className="text-sm text-gray-500 mb-6">
                Production and savings trends (Real Data)
              </p>
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mb-4"></div>
                  <p className="text-gray-500">Loading your data...</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <defs>
                      <linearGradient id="monthlyGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#16a34a" />
                        <stop offset="100%" stopColor="#22c55e" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="month"
                      interval={0}
                      angle={-45}
                      textAnchor="end"
                      height={60}
                      tick={{
                        fontSize: 12,
                        dy: 8
                      }}
                    />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="production"
                      stroke="url(#monthlyGradient)"
                      strokeWidth={3}
                      strokeLinecap="round"
                      dot={(props) => {
                        const isRealData = monthlyData[props.index]?.isRealData;
                        return isRealData ? (
                          <circle
                            cx={props.cx}
                            cy={props.cy}
                            r={6}
                            fill="#16a34a"
                            stroke="white"
                            strokeWidth={2}
                          />
                        ) : (
                          <circle
                            cx={props.cx}
                            cy={props.cy}
                            r={4}
                            fill="#e2e8f0"
                            stroke="#16a34a"
                            strokeWidth={1}
                          />
                        );
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100 
                          transition-all duration-300 hover:shadow-xl hover:bg-gradient-to-br from-white to-gray-50">
              <h3 className="font-semibold text-xl mb-4 text-gray-800">This Month</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Total Production</span>
                  <span className="font-bold text-lg">{Number(monthlyData[currentMonth]?.production || 0).toFixed(1)} kWh</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-600">Total Savings</span>
                  <span className="font-bold text-lg text-green-600">₹{Number(monthlyData[currentMonth]?.savings || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Avg Daily Production</span>
                  <span className="font-bold text-lg">{(Number(monthlyData[currentMonth]?.production || 0) / new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()).toFixed(1)} kWh</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-100
                          transition-all duration-300 hover:shadow-xl">
              <h3 className="font-semibold text-xl mb-4 text-gray-800">Environmental Impact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-white/80 rounded-lg backdrop-blur-sm">
                  <div className="p-3 bg-green-100 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600">CO₂ Saved</p>
                    <p className="font-bold text-xl">{statsData.co2Emission.toFixed(2)} kg</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-white/80 rounded-lg backdrop-blur-sm">
                  <div className="p-3 bg-green-100 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600">Tree Impact</p>
                    <p className="font-bold text-xl">{statsData.treeImpact.toFixed(0)} trees</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-white/80 rounded-lg backdrop-blur-sm">
                  <div className="p-3 bg-green-100 rounded-full">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-600">Total Savings</p>
                    <p className="font-bold text-xl">₹{statsData.totalSavings.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100
                          transition-all duration-300 hover:shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full -translate-y-16 translate-x-16 opacity-20"></div>
              <h3 className="font-semibold text-xl mb-4 text-gray-800">System Status</h3>
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-600">System Health</span>
                  <span className="px-4 py-1 bg-green-100 text-green-600 font-bold rounded-full">Excellent</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Last Maintenance</span>
                  <span className="font-bold">2 weeks ago</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Next Check</span>
                  <span className="font-bold">In 6 weeks</span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="flex-1 bg-gray-200 h-2 rounded-full">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '92%'}}></div>
                    </div>
                    <span className="ml-4 font-bold text-green-600">92%</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Overall System Performance</p>
                </div>
              </div>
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
              <p className="text-green-600 text-xl font-bold">Credit ₹60.86</p>
              <p className="text-gray-500 text-sm">Due 15/02/2025</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">Total Savings</h3>
              <p className="text-xl font-bold">₹89.00</p>
              <p className="text-gray-500 text-sm">From 890 kWh produced</p>
            </div>
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold">Grid Usage</h3>
              <p className="text-xl font-bold">₹28.14</p>
              <p className="text-gray-500 text-sm">234.5 kWh from grid</p>
            </div>
          </div>

          {/* Current Bill Details */}
          <div className="p-5 bg-white rounded-xl shadow-md">
            <h3 className="font-semibold mb-2">Current Bill - January 2025</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <p>
                  <strong>Grid Usage:</strong> 234.5 kWh × ₹0.12 = ₹28.14
                </p>
              </div>
              <div>
                <p>
                  <strong>Solar Credit:</strong> 890 kWh × ₹0.1 = -₹89.00
                </p>
              </div>
            </div>
            <p className="mt-3 text-green-600 font-bold text-lg">
              Net Credit: ₹60.86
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
                  <td>₹45.67</td>
                  <td>- ₹78.33</td>
                  <td className="text-green-600">Credit ₹32.66</td>
                  <td>Credit</td>
                </tr>
                <tr className="border-b">
                  <td>INV-2024-012</td>
                  <td>Nov 2024</td>
                  <td>₹52.30</td>
                  <td>- ₹85.20</td>
                  <td className="text-green-600">Credit ₹32.90</td>
                  <td>Credit</td>
                </tr>
                <tr className="border-b">
                  <td>INV-2024-011</td>
                  <td>Oct 2024</td>
                  <td>₹38.95</td>
                  <td>- ₹72.45</td>
                  <td className="text-green-600">Credit ₹33.50</td>
                  <td>Credit</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold mb-2">6-Month Summary</h3>
              <p>Total Grid Costs: ₹287.57</p>
              <p>Total Solar Credits: -₹419.38</p>
              <p className="text-green-600 font-bold">Net Savings: ₹131.81</p>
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
