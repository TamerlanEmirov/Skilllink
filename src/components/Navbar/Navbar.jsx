import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
  SignUpButton,
  useUser,
} from "@clerk/clerk-react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useUser();

  const isAdmin = user?.publicMetadata?.role === "admin";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`nav ${scrolled ? "nav-scrolled" : ""} ${
        open ? "nav-open" : ""
      }`}
    >
      <div className="nav-container">
        {/* LOGO */}
        <Link to="/" className="nav-logo">
          <span className="logo-icon">⚡</span> SkillLink
        </Link>

        {/* DESKTOP MENU */}
        <div className="nav-links">
          <NavLink to="/search">Find Mentors</NavLink>
          <NavLink to="/be-mentor">Be Mentor</NavLink>
        </div>

        {/* AUTH BUTTONS */}
        <div className="nav-auth">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn-outline">Login</button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="btn-primary">Get Started</button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            {/* ONLY ADMIN SEES DASHBOARD */}
            {isAdmin && (
              <Link to="/dashboard" className="btn-outline">
                Dashboard
              </Link>
            )}

            {/* PROFILE DROPDOWN (Clerk-in UserButton ilə) */}
            <UserButton
              appearance={{
                elements: {
                  userButtonPopoverCard: "rounded-xl shadow-lg",
                  userButtonTrigger: "w-10 h-10 rounded-full",
                },
              }}
              userProfileMode="navigation"
              userProfileUrl="/profile"
              afterSignOutUrl="/"
            />
          </SignedIn>
        </div>

        {/* BURGER MENU */}
        <button
          className={`nav-hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <NavLink to="/search" onClick={() => setOpen(false)}>
          Find Mentors
        </NavLink>

        <NavLink to="/be-mentor" onClick={() => setOpen(false)}>
          Be Mentor
        </NavLink>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="mobile-btn">Login</button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button className="mobile-btn primary">Get Started</button>
          </SignUpButton>
        </SignedOut>

        <SignedIn>
          {isAdmin && (
            <Link to="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
          )}
        </SignedIn>
      </div>
    </nav>
  );
}
