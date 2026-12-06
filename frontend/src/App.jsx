import React from 'react';
import './App.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import { Routes, Route } from 'react-router';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import ParticipantDashboard from './pages/participant/ParticipantDashboard';
import BrowseHackathons from './pages/participant/BrowseHackathons';
import HackathonDetails from './pages/participant/HackathonDetails';
import HackathonRegistration from './pages/participant/HackathonRegistration';
import RegistrationConfirmation from './pages/participant/RegistrationConfirmation';
import ParticipantLeaderboard from './pages/participant/ParticipantLeaderboard';

import ProfilePage from './pages/Profile/ProfilePage';

import CreateTeam from './pages/workflow/CreateTeam';
import JoinTeam from './pages/workflow/JoinTeam';
import ManageTeam from './pages/workflow/ManageTeam';
import Submissions from './pages/workflow/Submissions';
import SubmissionDetails from './pages/workflow/SubmissionDetails';
import Evaluation from './pages/workflow/Evaluation';
import Results from './pages/workflow/Results';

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

        <Route
          path="/participant/hackathons"
          element={<BrowseHackathons />}
        />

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

        {/* Team Management */}
        {/* CreateTeam */}    
         <Route 
         path="/participant/hackathons/:id/create-team" 
         element={<CreateTeam />}/>

        <Route 
        path="/participant/hackathons/:id/join-team" 
        element={<JoinTeam />}/>

        <Route
        path="/participant/hackathons/:id/manage-team"
        element={<ManageTeam />}
        />

        <Route
        path="/organizer/hackathons/:id/submissions"
        element={<Submissions />}
        />

        <Route
        path="/organizer/hackathons/:id/submissions/:submissionId"
        element={<SubmissionDetails />}
        />

        <Route
        path="/organizer/hackathons/:id/submissions/:submissionId/evaluate"
        element={<Evaluation />}
        />

        <Route
        path="/organizer/hackathons/:id/results"
        element={<Results />}
        />
        
      </Routes>
      
      <Footer />
    </div>
  );
}

export default App;
