import React, { useState } from "react";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCaptcha = () => setCaptchaVerified(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaVerified) return alert("⚠️ Please verify the captcha!");

    try {
      setLoading(true);

      // ✅ Replace with your real API endpoint
      const response = await axios.post("https://yourapi.com/login", {
        email,
        password,
      });

      // ✅ Assuming API returns a token and user data
      const { token, user } = response.data;

      // ✅ Store token for authentication
      localStorage.setItem("authToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Navigate to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      alert(error.response?.data?.message || "Login failed! Please try again.");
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
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
