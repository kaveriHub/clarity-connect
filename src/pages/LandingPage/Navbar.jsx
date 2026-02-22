import React from "react";
import { Link } from "react-router-dom"; // For Login/Signup link
import "./Navbar.css";
import logo from "../../assets/clarity-logo.png";

function Navbar() {
  // Smooth scroll handler
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Clarity Connect Logo" className="logo-img" />
      </div>

      <ul className="nav-links">
        <li onClick={() => handleScroll("hero")}>Home</li>
        <li onClick={() => handleScroll("categories")}>Our Services</li>
        <li onClick={() => handleScroll("advisors")}>Community</li>
        <li onClick={() => handleScroll("how-it-works")}>How It Works</li>
        <li onClick={() => handleScroll("reviews")}>Reviews</li>
        <li onClick={() => handleScroll("faq")}>FAQ</li>
        <li>
          <Link to="/login" className="login-link">Login/Signup</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
