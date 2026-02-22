// src/components/CareerSection.jsx
import React, { useState } from 'react';
import './CareerSection.css';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // ✅ import useNavigate

// Import images
import advisor1 from "../../assets/advisor1.jpg";
import advisor2 from "../../assets/advisor2.jpg";
import advisor3 from "../../assets/advisor3.jpg";
import advisor4 from "../../assets/advisor4.jpg";
import advisor5 from "../../assets/advisor5.jpg";

const careerAdvisors = [
  { name: 'Rohit Sharma', description: 'Expert in career growth and technical skills.', rating: 5, image: advisor1 },
  { name: 'Sneha Joshi', description: 'Guides professionals in career transitions.', rating: 4, image: advisor2 },
  { name: 'Amit Kulkarni', description: 'Helps with resume and interview preparations.', rating: 5, image: advisor3 },
  { name: 'Priya Deshmukh', description: 'Mentor for students and early career professionals.', rating: 4, image: advisor4 },
  { name: 'Kiran Patil', description: 'Career coach specializing in tech roles.', rating: 5, image: advisor5 }
];

const CareerSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate(); // ✅ navigation hook
  const cardsToShow = 3;

  const nextAdvisors = () => {
    setCurrentIndex(prev => (prev + cardsToShow >= careerAdvisors.length ? 0 : prev + cardsToShow));
  };

  const prevAdvisors = () => {
    setCurrentIndex(prev => (prev - cardsToShow < 0 ? careerAdvisors.length - cardsToShow : prev - cardsToShow));
  };

  const handleBookNow = (advisor) => {
    // Navigate to /advisor and pass advisor info via state
    navigate('/advisor', { state: { advisor } });
  };

  return (
    <div id="CareerSection" className="advisor-section">
      <h1 className="section-title"><b>Career Advisors</b></h1>
      <div className="advisor-container">
        <button className="arrow-btn left" onClick={prevAdvisors}>
          <FaChevronLeft />
        </button>

        <div className="advisor-cards">
          {careerAdvisors.slice(currentIndex, currentIndex + cardsToShow).map((advisor, index) => (
            <div className="advisor-card" key={index}>
              <img src={advisor.image} alt={advisor.name} className="advisor-img" />
              <h3 className="advisor-name">{advisor.name}</h3>
              <p className="advisor-desc">{advisor.description}</p>
              <div className="advisor-stars vertical-stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < advisor.rating ? 'filled-star' : 'empty-star'} />
                ))}
              </div>
              <button className="book-btn" onClick={() => handleBookNow(advisor)}>Book Now</button>
            </div>
          ))}
        </div>

        <button className="arrow-btn right" onClick={nextAdvisors}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default CareerSection;
