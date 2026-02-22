// src/pages/HomePage/HomePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import CareerSection from "./CareerSection";
import MentalHealthSection from "./MentalHealth";
import JobSection from "./JobSection";
import BlogSection from "./BlogSection";
import Footer from "./Footer";

const HomePage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div>
      <Navbar />
      <Hero />
      <AboutUs />
      <CareerSection />
      <MentalHealthSection />
      <JobSection />
      <BlogSection />
      <Footer />
     
    </div>
  );
};

export default HomePage;
