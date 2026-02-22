import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import googleIcon from "../assets/google-icon.png";
import "./Signup.css"; // ✅ Import CSS

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "CLIENT",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup data:", form);
  };

  const handleGoogleSignup = () => {
    console.log("Signing up with Google...");
  };

  const title = "Sign Up".split("");

  return (
    <motion.div
      className="signup-container"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="signup-title">
        {title.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {letter}
          </motion.span>
        ))}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="signup-input"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="signup-input"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="signup-input"
        />

        {/* Dropdown with chevron */}
        <div className="relative">
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="signup-select"
          >
            <option value="CLIENT">👤 Client</option>
            <option value="ADVISOR">💡 Advisor</option>
          </select>
          <span className="chevron">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>

        <button type="submit" className="signup-btn">
          Create Account
        </button>

        <div className="flex items-center justify-center">
          <span className="text-gray-500 text-sm">or</span>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignup}
          className="google-btn"
        >
          <img src={googleIcon} alt="Google" className="h-5 w-5" />
          Sign up with Google
        </button>
      </form>

      <p className="signup-footer">
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </motion.div>
  );
}
