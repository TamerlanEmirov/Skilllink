// Mentor.jsx
import { useState } from "react";
import "./Mentor.css";
import Booking from "../Booking/Booking";

export default function Mentor() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const mentor = {
    name: "Emily Carter",
    role: "Professional Chef & Culinary Mentor",
    rating: 4.9,
    reviews: 204,
    location: "Paris, France",
    responseTime: "Replies in ~2 hours",
    skills: [
      "Cooking",
      "Baking",
      "Healthy Meals",
      "Meal Prep",
      "Mediterranean Cuisine",
    ],
    price: 50,
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
  };

  return (
    <div className="mentor-details-page">
      {/* TOP SECTION */}
      <div className="mentor-header">
        <img src={mentor.img} alt="" className="mentor-profile-img" />

        <div className="mentor-info">
          <h1>{mentor.name}</h1>
          <p className="mentor-role">{mentor.role}</p>

          <div className="mentor-meta">
            <span>
              ⭐ {mentor.rating} ({mentor.reviews})
            </span>
            <span>📍 {mentor.location}</span>
            <span>⏳ {mentor.responseTime}</span>
          </div>

          <div className="mentor-tags-large">
            {mentor.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <div className="mentor-price-box">
            <p className="mentor-rate">
              ${mentor.price} <span>/ hour</span>
            </p>
            <button className="book-btn" onClick={() => setIsBookingOpen(true)}>
              Book Session
            </button>
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="mentor-section">
        <h2>About</h2>
        <p className="mentor-about">
          I am a professional chef with 12+ years of experience in restaurants,
          culinary schools, and private coaching. I help beginners and
          intermediate cooks master real-life cooking skills through clear
          guidance, personalized feedback, and practical exercises.
        </p>
      </div>

      {/* EXPERIENCE */}
      <div className="mentor-section">
        <h2>Experience</h2>
        <div className="exp-item">
          <h3>Senior Chef Instructor — Paris Culinary Academy</h3>
          <span className="exp-year">2018 — Present</span>
          <p>
            Teaching cooking fundamentals, bakery, restaurant plating, and
            healthy meal preparation to 500+ students.
          </p>
        </div>
        <div className="exp-item">
          <h3>Private Culinary Mentor</h3>
          <span className="exp-year">2014 — 2018</span>
          <p>
            Worked with individuals and small groups to improve home cooking
            skills and specialize in nutritional diets.
          </p>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="mentor-section">
        <h2>Student Reviews</h2>
        <div className="review-card">
          <h4>Anna Müller</h4>
          <span className="review-rating">⭐ 5.0</span>
          <p>
            Outstanding mentor! I improved my baking skills significantly within
            a week. Very clear explanations.
          </p>
        </div>

        <div className="review-card">
          <h4>John Smith</h4>
          <span className="review-rating">⭐ 4.8</span>
          <p>
            Emily is patient and professional. Her healthy recipes are
            fantastic.
          </p>
        </div>
      </div>

      {/* BOOKING MODAL */}
      {isBookingOpen && (
        <Booking mentor={mentor} onClose={() => setIsBookingOpen(false)} />
      )}
    </div>
  );
}
