import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/clarity-logo.png";

function Navbar({ onLogout }) {  // Add onLogout prop
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80; // Adjust if navbar has height
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false); // Close menu after clicking link
    }
  };

  const handleLogout = () => {
    setIsOpen(false);  // Close menu
    if (onLogout) onLogout(); // Call logout function passed from parent
    console.log("User logged out"); // placeholder logic
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo-container">
        <img src={logo} alt="Clarity Connect Logo" className="logo-img" />
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li onClick={() => handleScroll("home")}>Home</li>
        <li onClick={() => handleScroll("aboutus")}>About Us</li>
        <li onClick={() => handleScroll("CareerSection")}>Career</li>
        <li onClick={() => handleScroll("MentalHealthSection")}>Mental Health</li>
        <li onClick={() => handleScroll("JobSection")}>Jobs</li>
        <li onClick={() => handleScroll("BlogSection")}>Blogs</li>
        <li className="logout" onClick={handleLogout}>Logout</li>
      </ul>

      {/* Hamburger Icon */}
      <div
        className={`hamburger ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
