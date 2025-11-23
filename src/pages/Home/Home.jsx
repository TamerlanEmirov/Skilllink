import Hero from "../../components/Hero/Hero";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Hero />

      {/* CATEGORIES */}
      <section className="categories fade-in-up">
        <div className="categories-container">
          <h2 className="cat-title fade-in-up delay-1">Popular Categories</h2>
          <p className="cat-subtitle fade-in-up delay-2">
            Learn real-life skills from inspiring mentors
          </p>

          <div className="cat-grid">
            <div className="cat-card zoom-in delay-1">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 18V5l12-2v13"></path>
                  <circle cx="6" cy="18" r="3"></circle>
                  <circle cx="18" cy="16" r="3"></circle>
                </svg>
              </div>
              <h3>Music</h3>
            </div>

            <div className="cat-card zoom-in delay-2">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l4 4-8 8-4-4z"></path>
                  <path d="M16 6l2 2"></path>
                </svg>
              </div>
              <h3>Art & Drawing</h3>
            </div>

            <div className="cat-card zoom-in delay-3">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 3h16"></path>
                  <path d="M9 3v12"></path>
                  <path d="M15 3v12"></path>
                  <path d="M3 21h18"></path>
                </svg>
              </div>
              <h3>Cooking</h3>
            </div>

            <div className="cat-card zoom-in delay-4">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 4l16 16"></path>
                  <path d="M20 4L4 20"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <h3>Knitting & Crafts</h3>
            </div>

            <div className="cat-card zoom-in delay-5">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 6l-6 6 6 6"></path>
                  <path d="M16 6l6 6-6 6"></path>
                </svg>
              </div>
              <h3>Programming</h3>
            </div>

            <div className="cat-card zoom-in delay-6">
              <div className="cat-icon">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="7" r="4"></circle>
                  <path d="M5 21v-2a7 7 0 0114 0v2"></path>
                </svg>
              </div>
              <h3>Personal Development</h3>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="howitworks fade-in-up">
        <div className="how-container">
          <h2 className="how-title fade-in-up delay-1">How It Works</h2>
          <p className="how-subtitle fade-in-up delay-2">
            Start learning real-life skills with trusted mentors in just a few
            steps.
          </p>

          <div className="how-grid">
            <div className="how-card slide-up delay-1">
              <div className="how-icon">
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7"></circle>
                  <path d="M21 21l-4.3-4.3"></path>
                </svg>
              </div>
              <h3>Browse & Filter</h3>
              <p>Find mentors by skill, experience level, or category.</p>
            </div>

            <div className="how-card slide-up delay-2">
              <div className="how-icon">
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"></path>
                </svg>
              </div>
              <h3>Connect & Chat</h3>
              <p>Message mentors directly to discuss your goals.</p>
            </div>

            <div className="how-card slide-up delay-3">
              <div className="how-icon">
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h3>Schedule Sessions</h3>
              <p>Book flexible sessions that suit both you and your mentor.</p>
            </div>

            <div className="how-card slide-up delay-4">
              <div className="how-icon">
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6z"></path>
                </svg>
              </div>
              <h3>Learn Safely</h3>
              <p>Verified mentors & secure payments ensure safety.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta fade-in">
        <div className="cta-container">
          <h2 className="cta-title fade-in-up delay-1">
            Ready to Start Learning?
          </h2>
          <p className="cta-subtitle fade-in-up delay-2">
            Join thousands of learners achieving real skills.
          </p>

          <div className="cta-actions fade-in-up delay-3">
            <a href="#" className="cta-btn-primary">
              Browse Mentors
            </a>
            <a href="#" className="cta-btn-secondary">
              Become a Mentor
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
