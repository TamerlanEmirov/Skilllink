import { useEffect, useState } from "react";
import {
  FiClock,
  FiDollarSign,
  FiGlobe,
  FiUser,
  FiMail,
  FiBriefcase,
  FiLink,
} from "react-icons/fi";
import "./BeMentor.css";

export default function BeMentor() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }, []);

  return (
    <div className="mentor-page">
      {/* FLOATING SHAPES */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>

      {/* HERO */}
      <section className="mentor-hero reveal">
        <h1 className="mentor-title">Become a Mentor</h1>
        <p className="mentor-sub">
          Share your knowledge, inspire learners and build your personal brand.
        </p>

        <div className="mentor-badges">
          <div className="badge-card">
            <FiClock className="badge-icon" />
            <h3>Flexible Schedule</h3>
            <p>Teach anytime that fits your routine.</p>
          </div>

          <div className="badge-card">
            <FiDollarSign className="badge-icon" />
            <h3>Earn Money</h3>
            <p>Get paid for each mentoring session.</p>
          </div>

          <div className="badge-card">
            <FiGlobe className="badge-icon" />
            <h3>Global Reach</h3>
            <p>Connect with learners worldwide.</p>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="mentor-form-section reveal">
        <h2 className="form-title">Application Form</h2>

        <div className="progress">
          <div
            className="progress-line"
            style={{ width: step === 1 ? "33%" : step === 2 ? "66%" : "100%" }}
          ></div>
        </div>

        <form className="mentor-form">
          {step === 1 && (
            <div className="form-step fadeIn">
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-icon">
                  <FiUser />
                  <input type="text" placeholder="John Doe" />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-icon">
                  <FiMail />
                  <input type="email" placeholder="example@mail.com" />
                </div>
              </div>

              <button
                type="button"
                className="next-btn"
                onClick={() => setStep(2)}
              >
                Next
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step fadeIn">
              <div className="form-group">
                <label>Specialization</label>
                <div className="input-icon">
                  <FiBriefcase />
                  <select>
                    <option>Select field</option>
                    <option>Frontend Development</option>
                    <option>Backend Development</option>
                    <option>UI/UX Design</option>
                    <option>Data Science</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Short Bio</label>
                <textarea placeholder="Tell us about your experience..." />
              </div>

              <div className="form-buttons">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  type="button"
                  className="next-btn"
                  onClick={() => setStep(3)}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step fadeIn">
              <div className="form-group">
                <label>Portfolio Link</label>
                <div className="input-icon">
                  <FiLink />
                  <input type="url" placeholder="https://portfolio.com" />
                </div>
              </div>

              <div className="form-group">
                <label>Experience (Years)</label>
                <input type="number" placeholder="2" />
              </div>

              <button className="submit-btn glow-btn">
                Submit Application
              </button>

              <button
                type="button"
                className="back-btn mt20"
                onClick={() => setStep(2)}
              >
                Back
              </button>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
