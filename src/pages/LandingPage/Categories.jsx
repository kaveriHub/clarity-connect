import { useEffect } from "react";
import { BookOpen, Briefcase, HeartPulse } from "lucide-react";
import "./Categories.css";

export default function Categories() {
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);

  const services = [
    {
      icon: <BookOpen className="icon" />,
      title: "Education",
      description:
        "We provide expert guidance, study resources, and mentoring that help students make informed choices for their academic journey.",
    },
    {
      icon: <Briefcase className="icon" />,
      title: "Career",
      description:
        "Get career advice, skill development support, and insights from professionals to shape your future and achieve your goals.",
    },
    {
      icon: <HeartPulse className="icon" />,
      title: "Mental Well-being",
      description:
        "Our advisors support emotional and mental health by offering guidance, coping strategies, and access to trusted resources.",
    },
  ];

  return (
    <section className="services-section">
      <h2 className="section-title">OUR SERVICES</h2>
      <div  id="categories" className="underline"></div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="icon-wrapper">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
