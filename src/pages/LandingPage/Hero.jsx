import React from "react";
import { FaHeadset, FaCalendarAlt } from "react-icons/fa";
import "./Hero.css";

// Import image from src/images
import advisorImg from "../../assets/advisor.jpg";

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Left Side - Info */}
      <div id="hero" className ="hero-left fade-in">
        <h1>Get Expert Advice Anytime, Anywhere</h1>
        <p>
          Connect with professional advisors for guidance on various topics,
          from career and education to relationships and personal growth.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Browse Advisors</button>
          <button className="btn-secondary">Learn More</button>
        </div>

        {/* Feature Boxes */}
        <div className="hero-features">
          <div className="feature-box slide-up">
            <FaHeadset className="feature-icon" />
            <h3>Expert Advisors</h3>
          </div>
          <div
            className="feature-box slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <FaCalendarAlt className="feature-icon" />
            <h3>Flexible Scheduling</h3>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hero-right slide-up">
        <img src={advisorImg} alt="Advisor" className="hero-image" />
      </div>
    </section>
  );
};

export default Hero;
