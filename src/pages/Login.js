// src/pages/Login.js
import React, { useState } from "react";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCaptcha = () => setCaptchaVerified(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaVerified) {
      alert("⚠️ Please verify the captcha!");
      return;
    }

    try {
      setLoading(true);

      const url = "http://localhost:8080/auth/login";
      const res = await axios.post(
        url,
        { username, password },
        { headers: { "Content-Type": "application/json",
           "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS"
        }, timeout: 15000 }
      );
console.log("Login response:", res);
      const token = res.data;
      console.log("Received token:", token);
      if (!token) {
        console.warn("Login response had no token:", res.data);
        alert("Login succeeded but no token received. Check API response.");
      } else {
        console.log("Storing token and navigating to dashboard");
        localStorage.setItem("authToken", token);
        //localStorage.setItem("user", JSON.stringify(user ?? {}));
        navigate("/dashboard");
      }
    } catch (err) {

      if (err.response) {

        console.error("Server response:", err.response);
        alert(err.response.data?.message || `Login failed: ${err.response.status}`);
      } else if (err.request) {

        console.error("No response received:", err.request);
        alert("No response from server. Is backend running at http://localhost:8080 ?");
      } else {

        console.error("Login error:", err.message);
        alert("Login error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="captcha-box">
            <ReCAPTCHA
              sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
              onChange={handleCaptcha}
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={!captchaVerified || loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="signup-text">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
