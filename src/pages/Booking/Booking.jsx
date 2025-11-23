// Booking.jsx
import { useState, useEffect } from "react";
import "./Booking.css";

export default function Booking({ mentor, onClose }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isVisible, setIsVisible] = useState(false); // animasiya üçün

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const times = ["10:00", "12:00", "14:00", "16:00", "18:00"];

  // Modal fade-in effect
  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(), 300); // animasiya bitdikdən sonra bağla
  };

  return (
    <div className="booking-modal-overlay">
      <div className={`booking-modal ${isVisible ? "show" : ""}`}>
        <button className="close-btn" onClick={handleClose}>
          &times;
        </button>

        <h2>Book a Session</h2>
        <p className="booking-sub">
          Choose a date & time to start learning with <b>{mentor.name}</b>
        </p>

        <div className="booking-section">
          <h3>Select Day</h3>
          <div className="booking-days">
            {days.map((day) => (
              <button
                key={day}
                className={`day-btn ${selectedDay === day ? "active" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="booking-section">
          <h3>Select Time</h3>
          <div className="booking-times">
            {times.map((t) => (
              <button
                key={t}
                className={`time-btn ${selectedTime === t ? "active" : ""}`}
                onClick={() => setSelectedTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="booking-summary">
          <h3>Summary</h3>
          <p>
            <b>Mentor:</b> {mentor.name}
          </p>
          <p>
            <b>Price:</b> ${mentor.price}/hour
          </p>
          <p>
            <b>Day:</b>{" "}
            {selectedDay || <span className="empty">Not selected</span>}
          </p>
          <p>
            <b>Time:</b>{" "}
            {selectedTime || <span className="empty">Not selected</span>}
          </p>

          <button
            className="confirm-btn"
            disabled={!selectedDay || !selectedTime}
            onClick={handleClose}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}
