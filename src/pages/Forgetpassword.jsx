import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Forgetpassword.css"; // ✅ Import CSS

export default function Forgetpassword() {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const title = "Reset Password".split("");

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }
    setOtpSent(true);
    setError("");
    console.log("OTP sent to:", email);
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/;
    return regex.test(password);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }
    if (!validatePassword(newPassword)) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, and a special character."
      );
      return;
    }
    setError("");
    console.log("OTP:", otp, "New Password:", newPassword);
    alert("Password reset successful!");
  };

  return (
    <motion.div
      className="forget-container"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="forget-title">
        {title.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
          >
            {letter}
          </motion.span>
        ))}
      </h2>

      {!otpSent ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="forget-input"
            required
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="forget-btn">
            Send OTP
          </button>
        </form>
      ) : (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="forget-input"
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="forget-input"
            required
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="forget-btn">
            Reset Password
          </button>
        </form>
      )}

      <p className="forget-footer">
        Remember your password?{" "}
        <Link to="/login">Back to Login</Link>
      </p>
    </motion.div>
  );
}
