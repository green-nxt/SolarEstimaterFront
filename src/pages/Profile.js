import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCreditCard, FaUniversity, FaMobileAlt, FaCheckCircle, FaClock } from "react-icons/fa";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-green-600 mb-8">⚡ GreenNxt</h2>
        <nav className="space-y-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center w-full text-left px-4 py-2 rounded-lg hover:bg-green-50 text-gray-700"
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center w-full text-left px-4 py-2 rounded-lg bg-green-100 text-green-700 font-semibold"
          >
            👤 Profile
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 flex items-center">
            👤 User Profile
          </h2>

          {/* User Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="text-gray-500">Name</h4>
              <p className="font-semibold text-lg">John Doe</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="text-gray-500">Email</h4>
              <p className="font-semibold text-lg">john@example.com</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="text-gray-500">Solar Panel Purchased</h4>
              <p className="font-semibold text-lg">12 March 2022</p>
            </div>
            <div className="p-6 border rounded-lg shadow-sm">
              <h4 className="text-gray-500">Last Service</h4>
              <p className="font-semibold text-lg">5 June 2023</p>
            </div>
          </div>

          {/* Solar Details */}
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">Solar Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-blue-50 rounded-lg shadow">
              <h6 className="text-gray-500">Total Generated</h6>
              <p className="text-blue-600 font-bold text-xl">12,000 kWh</p>
            </div>
            <div className="p-6 bg-green-50 rounded-lg shadow">
              <h6 className="text-gray-500">Total Stored</h6>
              <p className="text-green-600 font-bold text-xl">8,500 kWh</p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-between">
            <button
              onClick={() => navigate("/dashboard")}
              className="bg-gray-200 text-gray-700 py-2 px-6 rounded hover:bg-gray-300"
            >
              ⬅ Back to Dashboard
            </button>
            <button
              onClick={() => navigate("/")}
              className="bg-red-500 text-white py-2 px-6 rounded hover:bg-red-600"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* ================= PAYMENT GATEWAY SECTION ================= */}
        <div className="max-w-5xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-3xl font-bold text-green-600 mb-6">💳 Payment Gateway</h2>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white shadow-md rounded-xl p-6 border-l-4 border-blue-500">
              <h2 className="text-lg font-semibold text-gray-600">Total Due Amount</h2>
              <p className="text-2xl font-bold text-blue-600">₹12,500</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6 border-l-4 border-green-500">
              <h2 className="text-lg font-semibold text-gray-600">Total Paid</h2>
              <p className="text-2xl font-bold text-green-600">₹38,000</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6 border-l-4 border-yellow-500">
              <h2 className="text-lg font-semibold text-gray-600">Last Payment</h2>
              <p className="text-2xl font-bold text-yellow-600">₹7,500</p>
              <p className="text-sm text-gray-500">on 20 Aug 2025</p>
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-white shadow-md rounded-xl p-6 mb-10">
            <h2 className="text-xl font-bold text-gray-700 mb-4">📜 Transaction History</h2>
            <div className="overflow-x-auto">
              <table className="table-auto w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th className="p-3">Date</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Method</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">20 Aug 2025</td>
                    <td className="p-3">₹7,500</td>
                    <td className="p-3 flex items-center gap-2"><FaMobileAlt className="text-green-500" /> UPI</td>
                    <td className="p-3 text-green-600 font-semibold flex items-center gap-1"><FaCheckCircle /> Success</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">10 Jul 2025</td>
                    <td className="p-3">₹12,000</td>
                    <td className="p-3 flex items-center gap-2"><FaUniversity className="text-blue-500" /> Bank Transfer</td>
                    <td className="p-3 text-green-600 font-semibold flex items-center gap-1"><FaCheckCircle /> Success</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">15 Jun 2025</td>
                    <td className="p-3">₹5,000</td>
                    <td className="p-3 flex items-center gap-2"><FaCreditCard className="text-purple-500" /> Card</td>
                    <td className="p-3 text-yellow-600 font-semibold flex items-center gap-1"><FaClock /> Pending</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-700 mb-4">💰 Make a Payment</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* UPI */}
              <div className="p-6 bg-green-100 border border-green-300 rounded-xl text-center hover:shadow-lg cursor-pointer transition">
                <FaMobileAlt className="text-green-600 text-3xl mx-auto mb-2" />
                <h3 className="text-lg font-bold text-green-700">Pay via UPI</h3>
                <p className="text-sm text-gray-600">Google Pay, PhonePe, Paytm</p>
              </div>

              {/* Bank Transfer */}
              <div className="p-6 bg-blue-100 border border-blue-300 rounded-xl text-center hover:shadow-lg cursor-pointer transition">
                <FaUniversity className="text-blue-600 text-3xl mx-auto mb-2" />
                <h3 className="text-lg font-bold text-blue-700">Bank Transfer</h3>
                <p className="text-sm text-gray-600">NEFT, RTGS, IMPS</p>
              </div>

              {/* Card Payment */}
              <div className="p-6 bg-purple-100 border border-purple-300 rounded-xl text-center hover:shadow-lg cursor-pointer transition">
                <FaCreditCard className="text-purple-600 text-3xl mx-auto mb-2" />
                <h3 className="text-lg font-bold text-purple-700">Credit / Debit Card</h3>
                <p className="text-sm text-gray-600">Visa, Mastercard, RuPay</p>
              </div>
            </div>

            {/* Pay Now Button */}
            <div className="mt-6 text-center">
              <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-3 rounded-lg shadow-lg font-bold hover:scale-105 transition">
                Pay Now →
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
