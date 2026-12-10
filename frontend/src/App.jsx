
import React from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import { Routes, Route } from "react-router";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// Participant Pages
import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import BrowseHackathons from "./pages/participant/BrowseHackathons";
import HackathonDetails from "./pages/participant/HackathonDetails";
import HackathonRegistration from "./pages/participant/HackathonRegistration";
import RegistrationConfirmation from "./pages/participant/RegistrationConfirmation";
import ParticipantLeaderboard from "./pages/participant/ParticipantLeaderboard";

// Profile
import ProfilePage from "./pages/Profile/ProfilePage";

// Organizer Pages
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import ManageHackathons from "./pages/organizer/ManageHackathons";
import CreateHackathon from "./pages/organizer/CreateHackathon";
import ManageProblems from "./pages/organizer/ManageProblems";
import HackathonDetailsOrganizer from "./pages/organizer/HackathonDetailsOrganizer";
import CreateProblemStatement from "./pages/organizer/CreateProblemStatement";
import EditProfile from "./pages/Profile/EditProfile";
import ProfileImageUpload from "./pages/Profile/ProfileImageUpload";

import CreateTeam from './pages/workflow/CreateTeam';
import JoinTeam from './pages/workflow/JoinTeam';
import ManageTeam from './pages/workflow/ManageTeam';
import Submissions from './pages/workflow/Submissions';
import SubmissionDetails from './pages/workflow/SubmissionDetails';
import Evaluation from './pages/workflow/Evaluation';
import Results from './pages/workflow/Results';
import ProtectedRoute from './routes/ProtectedRoute';
import UnauthorizedPage from './pages/UnAuthorized';

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Common Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/unauthorized"
          element={<UnauthorizedPage />}
        />



        {/* Participant Pages */}
        <Route
          path="/participant/dashboard"
          element={
            <ProtectedRoute allowedRoles={["PARTICIPANT"]}>
              <ParticipantDashboard />
            </ProtectedRoute>}
        />
        <Route path="/participant/hackathons" element={<BrowseHackathons />} />
        <Route
          path="/participant/hackathons/:id"
          element={<HackathonDetails />}
        />
        <Route
          path="/participant/hackathons/:id/register"
          element={<ProtectedRoute allowedRoles={["PARTICIPANT"]}><HackathonRegistration /></ProtectedRoute>}
        />
        <Route
          path="/participant/registration-confirmation"
          element={<ProtectedRoute allowedRoles={["PARTICIPANT"]}><RegistrationConfirmation /></ProtectedRoute>}
        />
        <Route
          path="/participant/leaderboard/:id"
          element={<ParticipantLeaderboard />}
        />



        {/* Profile */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>} />
        <Route path="/edit-profile" element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>} />
        <Route path="/upload-profile-photo" element={<ProfileImageUpload />} />



        {/* Organizer Pages */}
        <Route path="/organizer/dashboard" element={
          <ProtectedRoute allowedRoles={["ORGANIZER"]}>
            <OrganizerDashboard />
          </ProtectedRoute>} />
        <Route path="/organizer/hackathons" element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><ManageHackathons /></ProtectedRoute>} />
        <Route
          path="/organizer/hackathons/create"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><CreateHackathon /></ProtectedRoute>}
        />
        <Route path="/organizer/problems" element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><ManageProblems /></ProtectedRoute>} />
        <Route
          path="/organizer/hackathons/:id"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><HackathonDetailsOrganizer /></ProtectedRoute>}
        />
        <Route
          path="/organizer/problems/create"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><CreateProblemStatement /></ProtectedRoute>}
        />

        {/* Team Management */}
        {/* CreateTeam */}
        <Route
          path="/participant/hackathons/:id/create-team"
          element={<ProtectedRoute allowedRoles={["PARTICIPANT"]}><CreateTeam /></ProtectedRoute>} />

        <Route
          path="/participant/hackathons/:id/join-team"
          element={<ProtectedRoute allowedRoles={["PARTICIPANT"]}><JoinTeam /></ProtectedRoute>} />

        <Route
          path="/participant/hackathons/:id/manage-team"
          element={<ProtectedRoute allowedRoles={["PARTICIPANT"]}><ManageTeam /></ProtectedRoute>}
        />

        <Route
          path="/organizer/hackathons/:id/submissions"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><Submissions /></ProtectedRoute>}
        />

        <Route
          path="/organizer/hackathons/:id/submissions/:submissionId"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><SubmissionDetails /></ProtectedRoute>}
        />

        <Route
          path="/organizer/hackathons/:id/submissions/:submissionId/evaluate"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><Evaluation /></ProtectedRoute>}
        />

        <Route
          path="/organizer/hackathons/:id/results"
          element={<ProtectedRoute allowedRoles={["ORGANIZER"]}><Results /></ProtectedRoute>}
        />

      </Routes>

      <Footer />
    </div>
  );
}

export default App;
