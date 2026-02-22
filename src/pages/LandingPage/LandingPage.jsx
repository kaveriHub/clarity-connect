import React from "react";
import Navbar from "./Navbar"; // ✅ new landing navbar
import Hero from "./Hero";
import Categories from "./Categories";
import AdvisorsSection from "./AdvisorsSection";
import HowItWorks from "./HowItWorks";
import Reviews from "./Reviews";
import FAQ from "./FAQ";
import Footer from "../HomePage/Footer";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Categories />
      <AdvisorsSection />
      <HowItWorks />
      <Reviews />
      <FAQ />
      <Footer />
    </div>
  );
};

export default LandingPage;
