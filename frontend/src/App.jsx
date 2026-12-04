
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
import ProfilePage from './pages/Profile/ProfilePage';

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

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage/>}/>
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
