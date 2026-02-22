import React from "react";
import { FaUserShield, FaUsers, FaLock } from "react-icons/fa";
import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <section className="howitworks-section">
      <h2 className="howitworks-title">"How It Works..??"</h2>
      <div id="how-it-works"  className="howitworks-container">
        
        <div className="howitworks-card orange">
          <FaUserShield className="howitworks-icon" />
          <h3>Science You Can Trust</h3>
          <p>
            Every service is based on proven, evidence-backed models designed to
            deliver real and measurable results.
          </p>
        </div>

        <div className="howitworks-card yellow">
          <FaUsers className="howitworks-icon" />
          <h3>Experts Who Understand You</h3>
          <p>
            Licensed professionals trained to listen, guide, and support you with
            personalized advice at your own pace.
          </p>
        </div>

        <div className="howitworks-card orange">
          <FaLock className="howitworks-icon" />
          <h3>Privacy You Can Rely On</h3>
          <p>
            Your sessions, progress, and personal details remain confidential and
            completely secure.
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
