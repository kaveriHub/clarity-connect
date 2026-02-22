import React, { useState } from "react";
import "./FAQ.css";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What is Clarity Connect?",
    answer:
      "Clarity Connect is a platform where you can connect with advisors for guidance on love, career, education, and professional growth."
  },
  {
    question: "How do I connect with an advisor?",
    answer:
      "You can sign up, explore available advisors, and request a session with the advisor that best fits your needs."
  },
  {
    question: "Is my information private?",
    answer:
      "Yes, your information and conversations with advisors are kept strictly confidential."
  },
  {
    question: "Do I need to pay for advice?",
    answer:
      "Some advisors may provide free sessions, while others may charge a fee. You can see details before booking."
  },
  {
    question: "Can I become an advisor?",
    answer:
      "Yes, you can register as an advisor on Clarity Connect by providing your details, experience, and expertise."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq"className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{faq.question}</span>
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
