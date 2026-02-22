import "./AboutUs.css";
import advisor1 from "../../assets/advisor1.jpg";
import advisor2 from "../../assets/advisor2.jpg";
import advisor3 from "../../assets/advisor3.jpg";
import advisor4 from "../../assets/advisor4.jpg";
import advisor5 from "../../assets/advisor5.jpg";

export default function AdvisorsSection() {
  return (
    <section id="aboutus" className="advisors-section">
      {/* Left Side Text */}
      <div className="advisor-text">
        <h2 className="advisor-heading">
  Professional and Qualified Advisors
  <span className="trust-text">You Can Trust</span>
</h2>

          <p>
          At <strong>Clarity Connect</strong>, we bring together a network of 
          expert advisors who can guide you through challenges in 
          <strong> Education, Career, and Mental Well-being</strong>.  
          Whether you're preparing for exams, planning your career path, or 
          seeking emotional support, our advisors ensure you get 
          personalized guidance anytime, anywhere.  
        </p>
        <p>
          With Clarity Connect, you can connect with trusted professionals 
          and get the same quality of advice as you would expect in person – 
          but with the flexibility to access support whenever you need it.
        </p>
        <button className="btn-primary">Meet Them Now</button>
      </div>

      {/* Right Side Images */}
      <div className="advisor-gallery">
        <img src={advisor1} alt="advisor" className="big-rect" />
        <img src={advisor2}  alt="advisor" className="circle" />
        <img src={advisor3}  alt="advisor" className="tall-rect" />
        <img src={advisor4}  alt="advisor" className="small-square" />
        <img src={advisor5}  alt="advisor" className="circle" />

      </div>
    </section>
  );
}
