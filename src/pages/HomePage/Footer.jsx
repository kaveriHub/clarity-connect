import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About / Brand */}
        <div className="footer-section about">
          <h2 className="footer-brand">Clarity Connect</h2>
          <p>
            Empowering Careers, Supporting Mental Health, and Connecting You
            to Opportunities.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#aboutus">About Us</a></li>
            <li><a href="#CareerSection">Career</a></li>
            <li><a href="#MentalHealthSection">Mental Health</a></li>
            <li><a href="#JobSection">Jobs</a></li>
            <li><a href="#BlogSection">Blogs</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: hello@clarityconnect.com</p>
          <p>Phone: +91 987-654-3210</p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-section newsletter">
          <h3>Subscribe</h3>
          <p>Get latest updates, articles, and opportunities.</p>
          <form>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Clarity Connect. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
