import React from 'react'
import './App.css';
import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import Footer from './Components/Footer'
import ParticipantDashboard from './pages/participant/ParticipantDashboard';
import BrowseHackathons from './pages/participant/BrowseHackathons';
import HackathonDetails from './pages/participant/HackathonDetails';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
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
      </Routes>
      <Footer />
    </div>
  )
}

export default App
