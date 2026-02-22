import React, { useState } from "react";
import "./BlogSection.css";

const initialArticles = [
  { emoji: "💼", category: "Career Growth", title: "5 Signs It's Time for a Career Change", excerpt: "Learn to recognize the key indicators that suggest it might be time to pivot your career path and pursue new opportunities.", author: "MJ", authorName: "Michael Johnson", date: "Dec 12, 2024" },
  { emoji: "🌱", category: "Mental Health", title: "Managing Work Anxiety: A Practical Guide", excerpt: "Effective techniques to reduce workplace stress and anxiety while maintaining peak performance in your professional life.", author: "LM", authorName: "Lisa Martinez", date: "Dec 10, 2024" },
  { emoji: "🎯", category: "Job Search", title: "Networking Without the Awkwardness", excerpt: "Transform your approach to professional networking with authentic strategies that feel natural and build genuine connections.", author: "RK", authorName: "Robert Kim", date: "Dec 8, 2024" },
  { emoji: "⚖️", category: "Work-Life Balance", title: "Setting Boundaries That Actually Work", excerpt: "Learn how to establish and maintain healthy boundaries between your professional and personal life for better overall wellbeing.", author: "AW", authorName: "Amanda Wilson", date: "Dec 5, 2024" },
  { emoji: "📈", category: "Professional Development", title: "Skills That Future-Proof Your Career", excerpt: "Identify and develop the essential skills that will keep you relevant and competitive in tomorrow's job market.", author: "DT", authorName: "David Thompson", date: "Dec 3, 2024" },
  { emoji: "🤝", category: "Mental Health", title: "Building Confidence After Job Rejection", excerpt: "Practical strategies to maintain self-esteem and motivation when facing rejection in your job search journey.", author: "JL", authorName: "Jennifer Lee", date: "Dec 1, 2024" },
];

const BlogSection = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const next = () => {
    if (startIndex + visibleCount < initialArticles.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <div id="BlogSection" className="blog-container">
      <div className="blog-header">
        <h1 className="blog-title"><b>Clarity Connect Blog</b></h1>
        <p className="blog-subtitle">Insights, tips, and guidance for your career journey and mental wellness</p>
      </div>

      <div className="carousel-wrapper">
        <button className="arrow left" onClick={prev} disabled={startIndex === 0}>&lt;</button>

        <div className="carousel">
          {initialArticles.slice(startIndex, startIndex + visibleCount).map((article, idx) => (
            <div className="blog-card" key={idx}>
              <div className="blog-image">{article.emoji}</div>
              <div className="blog-content">
                <span className="blog-category">{article.category}</span>
                <h3 className="blog-card-title">{article.title}</h3>
                <p className="blog-excerpt">{article.excerpt}</p>
                <div className="blog-meta">
                  <div className="blog-author">
                    <div className="author-avatar">{article.author}</div>
                    <span className="author-name">{article.authorName}</span>
                  </div>
                  <span className="blog-date">{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={next} disabled={startIndex + visibleCount >= initialArticles.length}>&gt;</button>
      </div>
    </div>
  );
};

export default BlogSection;
