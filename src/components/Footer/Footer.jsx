import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-column brand">
          <h3>MentorMatch</h3>
          <p>
            Connecting learners with trusted mentors for personalized and
            effective learning.
          </p>
        </div>

        <div class="footer-column">
          <h4>For Learners</h4>
          <a href="#">Find a Mentor</a>
          <a href="#">How it Works</a>
          <a href="#">Success Stories</a>
        </div>

        <div class="footer-column">
          <h4>For Mentors</h4>
          <a href="#">Become a Mentor</a>
          <a href="#">Mentor Resources</a>
          <a href="#">Pricing</a>
        </div>

        <div class="footer-column">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Install App</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2024 MentorMatch. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
