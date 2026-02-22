import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // ✅ useNavigate for redirect
import "./Login.css"; // ✅ Import CSS

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // ✅ initialize navigation

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy login check (replace with real API later)
    if (form.email === "test@example.com" && form.password === "1234") {
      localStorage.setItem("isLoggedIn", "true"); // save login
      navigate("/home"); // ✅ redirect to HomePage
    } else {
      alert("Invalid email or password");
    }
  };

  const title = "Login".split("");

  return (
    <motion.div
      className="login-container"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated Title */}
      <h2 className="login-title">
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="login-input"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="login-input"
          required
        />

        <div className="text-right">
          <Link to="/forgot-password" className="forgot-link">
            Forgot Password?
          </Link>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      {/* Footer */}
      <p className="login-footer">
        Don’t have an account?{" "}
        <Link to="/signup" className="signup-link">Sign Up</Link>
      </p>
    </motion.div>
  );
}
