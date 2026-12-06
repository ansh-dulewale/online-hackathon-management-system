import React from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import { Routes, Route } from "react-router";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import BrowseHackathons from "./pages/participant/BrowseHackathons";
import HackathonDetails from "./pages/participant/HackathonDetails";
import HackathonRegistration from "./pages/participant/HackathonRegistration";
import RegistrationConfirmation from "./pages/participant/RegistrationConfirmation";
import ParticipantLeaderboard from "./pages/participant/ParticipantLeaderboard";

import ProfilePage from "./pages/Profile/ProfilePage";

import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import ManageHackathons from "./pages/organizer/ManageHackathons";
import CreateHackathon from "./pages/organizer/CreateHackathon";
import ManageProblems from "./pages/organizer/ManageProblems";
import HackathonDetailsOrganizer from "./pages/organizer/HackathonDetailsOrganizer";
import CreateProblemStatement from "./pages/organizer/CreateProblemStatement";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Common Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Participant Pages */}
        <Route
          path="/participant/dashboard"
          element={<ParticipantDashboard />}
        />

        <Route path="/participant/hackathons" element={<BrowseHackathons />} />

        <Route
          path="/participant/hackathons/:id"
          element={<HackathonDetails />}
        />

        <Route
          path="/participant/hackathons/:id/register"
          element={<HackathonRegistration />}
        />

        <Route
          path="/participant/registration-confirmation"
          element={<RegistrationConfirmation />}
        />

        {/* Individual Hackathon Leaderboard */}
        <Route
          path="/participant/leaderboard/:id"
          element={<ParticipantLeaderboard />}
        />

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />

        {/* Organizer Pages */}
        <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
        <Route path="/organizer/hackathons" element={<ManageHackathons />} />
        <Route
          path="/organizer/hackathons/create"
          element={<CreateHackathon />}
        />
        <Route path="/organizer/problems" element={<ManageProblems />} />
        <Route
          path="/organizer/hackathons/:id"
          element={<HackathonDetailsOrganizer />}
        />
        <Route
          path="/organizer/problems/create"
          element={<CreateProblemStatement />}
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
