import { useEffect, useState } from "react";
import "./Hero.css";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  return (
    <section className={`hero ${visible ? "show" : ""}`}>
      <div className="hero-glow"></div>

      <div className="hero-container">
        {/* LEFT SIDE */}
        <div className="hero-left">
          <h1 className="hero-title">
            Learn Faster with
            <span> Expert Mentors</span>
          </h1>

          <p className="hero-desc">
            Connect with experienced mentors in programming, design, marketing
            and more. Get 1-on-1 guidance to reach your goals faster.
          </p>

          <div className="hero-actions">
            <a href="/search" className="hero-btn-primary">
              Find a Mentor
            </a>
            <a href="/how-it-works" className="hero-btn-secondary">
              How it works
            </a>
          </div>
        </div>

        {/* RIGHT SIDE — NEW ORBIT ANIMATION */}
        <div className="hero-right">
          <div className="orbit orbit1">
            <span className="dot"></span>
          </div>
          <div className="orbit orbit2">
            <span className="dot"></span>
          </div>
          <div className="orbit orbit3">
            <span className="dot"></span>
          </div>
        </div>
      </div>
    </section>
  );
}
