import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";

// Pages
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Home from "./pages/Home/Home";
import Mentor from "./pages/Mentor/Mentor";
import Booking from "./pages/Booking/Booking";
import Chat from "./pages/Chat/Chat";
import Dashboard from "./pages/Dashboard/Dashboard";
import MentorSearch from "./pages/MentorSearch/MentorSearch";
// Admin
import Users from "./pages/Admin/Users/Users";
import Mentors from "./pages/Admin/Mentors/Mentors";
import Stats from "./pages/Admin/Stats/Stats";

// Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import BeMentor from "./pages/BeMentor/BeMentor";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function App() {
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<MentorSearch />} />
          <Route path="/be-mentor" element={<BeMentor />} />
          <Route path="/mentor/:id" element={<Mentor />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/chat" element={<Chat />} />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Admin */}
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/mentors" element={<Mentors />} />
          <Route path="/admin/stats" element={<Stats />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ClerkProvider>
  );
}
