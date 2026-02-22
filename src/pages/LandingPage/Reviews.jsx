import React, { useState } from 'react';
import './Reviews.css';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const reviews = [
  {
    name: 'Sneha Patil',
    comment: 'Clarity Connect helped me get guidance at the right moment. Highly recommended!',
    rating: 5
  },
  {
    name: 'Ravi Kulkarni',
    comment: 'The advisors are truly professional and caring. Felt heard and understood.',
    rating: 4
  },
  {
    name: 'Ananya Deshmukh',
    comment: 'Great platform to find help when you feel stuck in life.',
    rating: 5
  },
  {
    name: 'Kiran Joshi',
    comment: 'Very easy to connect with advisors. Simple and smooth process!',
    rating: 4
  },
  {
    name: 'Meera Sharma',
    comment: 'I got clarity on my career path. Life-changing platform!',
    rating: 5
  },
  {
    name: 'Arjun Verma',
    comment: 'The advice I received was genuine and practical.',
    rating: 5
  }
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReviews = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 3 >= reviews.length ? 0 : prevIndex + 3
    );
  };

  const prevReviews = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - 3 < 0 ? reviews.length - 3 : prevIndex - 3
    );
  };

  return (
    <div id="reviews" className="reviews-section">
      <h2 className="reviews-title">"People Reviews"</h2>

      <div className="review-container">
        <button className="arrow-btn left" onClick={prevReviews}>
          <FaChevronLeft />
        </button>

        <div className="review-cards">
          {reviews.slice(currentIndex, currentIndex + 3).map((review, index) => (
            <div className="review-card" key={index}>
              <p className="review-comment">“{review.comment}”</p>
              <div className="review-stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < review.rating ? 'filled-star' : 'empty-star'}
                  />
                ))}
              </div>
              <p className="review-name">- {review.name}</p>
            </div>
          ))}
        </div>

        <button className="arrow-btn right" onClick={nextReviews}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Reviews;
