// src/components/JobSection.jsx
import React, { useState } from 'react';
import './CareerSection.css'; // You can create a separate CSS if needed
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // ✅ navigation hook

// Import images properly
import advisor1 from "../../assets/advisor1.jpg";
import advisor2 from "../../assets/advisor2.jpg";
import advisor3 from "../../assets/advisor3.jpg";
import advisor4 from "../../assets/advisor4.jpg";
import advisor5 from "../../assets/advisor5.jpg";

const jobAdvisors = [
  { name: 'Vikram Desai', description: 'Specialist in job search and placement strategies.', rating: 5, image: advisor1 },
  { name: 'Shruti Jain', description: 'Helps with resume building and interviews.', rating: 4, image: advisor2 },
  { name: 'Ankit Sharma', description: 'Career guidance for tech and non-tech roles.', rating: 5, image: advisor3 },
  { name: 'Riya Nair', description: 'Assists in networking and job applications.', rating: 4, image: advisor4 },
  { name: 'Manish Kulkarni', description: 'Job coach for freshers and experienced professionals.', rating: 5, image: advisor5 }
];

const JobSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate(); // ✅ navigation hook
  const cardsToShow = 3;

  const nextAdvisors = () => {
    setCurrentIndex(prev => (prev + cardsToShow >= jobAdvisors.length ? 0 : prev + cardsToShow));
  };

  const prevAdvisors = () => {
    setCurrentIndex(prev => (prev - cardsToShow < 0 ? jobAdvisors.length - cardsToShow : prev - cardsToShow));
  };

  const handleBookNow = (advisor) => {
    // Navigate to /advisor and pass advisor info via state
    navigate('/advisor', { state: { advisor } });
  };

  return (
    <div id="JobSection" className="advisor-section">
      <h1 className="section-title"><b>Job Advisors</b></h1>
      <div className="advisor-container">
        <button className="arrow-btn left" onClick={prevAdvisors}>
          <FaChevronLeft />
        </button>

        <div className="advisor-cards">
          {jobAdvisors.slice(currentIndex, currentIndex + cardsToShow).map((advisor, index) => (
            <div className="advisor-card" key={index}>
              <img src={advisor.image} alt={advisor.name} className="advisor-img" />
              <h3 className="advisor-name">{advisor.name}</h3>
              <p className="advisor-desc">{advisor.description}</p>
              <div className="advisor-stars">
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

export default JobSection;
