import React, { useState, useRef, useEffect } from "react";
import "./AdvisorPage.css";
import { Brain, Sparkles, Smile } from "lucide-react";

const AdvisorPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [showMore, setShowMore] = useState(false);
  const bookingRef = useRef(null);

  const services = [
    {
      id: 1,
      title: "Career Guidance",
      subtitle: "Plan your next big step",
      price: "₹499",
      duration: "30 mins",
      icon: <Brain />,
      color: "blue",
    },
    {
      id: 2,
      title: "Life Coaching",
      subtitle: "Find clarity and focus",
      price: "₹699",
      duration: "45 mins",
      icon: <Sparkles />,
      color: "purple",
    },
    {
      id: 3,
      title: "Stress Relief",
      subtitle: "Quick tips to relax",
      price: "₹299",
      duration: "15 mins",
      icon: <Smile />,
      color: "teal",
    },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (bookingRef.current && !bookingRef.current.contains(event.target)) {
        setSelectedService(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBook = () => {
    if (!date || !time) {
      alert("Please select both date and time before booking.");
      return;
    }
    alert(`Booking confirmed for ${selectedService?.title} on ${date} at ${time}`);
    setDate("");
    setTime("");
    setSelectedService(null);
  };

  return (
    <div
      className="advisor-container"
      style={{
        minHeight: "100vh",
        background: "#f9f9ff",
        position: "relative",
        zIndex: 10,
        overflow: "visible",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "40px",
      }}
    >
      <div className="advisor-left" style={{ width: "35%", padding: "20px" }}>
        <img
          src="https://via.placeholder.com/150"
          alt="advisor"
          style={{ borderRadius: "50%", marginBottom: "10px" }}
        />
        <h2>Dr. Meera Kapoor</h2>
        <p><b>Clinical Psychologist</b></p>
        <p><b>PhD in Psychology</b>, Delhi University</p>
        <p><b>Experience:</b> 10+ years</p>
        <p><b>Speciality:</b> Mental Clarity & Career Guidance</p>
        <p>⭐⭐⭐⭐☆ (120 reviews)</p>

        <button
          style={{
            background: "#4e73df",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 16px",
            cursor: "pointer",
          }}
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "Know More"}
        </button>

        {showMore && (
          <div style={{ marginTop: "15px" }}>
            Dr. Meera Kapoor has helped 500+ clients worldwide find mental
            clarity and purpose in their careers. Certified in CBT and awarded
            Best Psychologist 2022.
          </div>
        )}
      </div>

      <div className="advisor-right" style={{ width: "60%", padding: "20px" }}>
        <h2>Available Services</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                width: "250px",
                background: "white",
                cursor: "pointer",
              }}
              onClick={() => setSelectedService(service)}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.subtitle}</p>
              <p>
                <b>{service.price}</b> • {service.duration}
              </p>

              {selectedService?.id === service.id && (
                <div ref={bookingRef} style={{ marginTop: "10px" }}>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ marginRight: "5px" }}
                  />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    style={{ marginRight: "5px" }}
                  />
                  <button
                    onClick={handleBook}
                    style={{
                      background: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                    }}
                  >
                    Book
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdvisorPage;
