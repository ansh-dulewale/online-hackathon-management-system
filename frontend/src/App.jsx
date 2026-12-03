import React from 'react'
import './App.css';
import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import Footer from './Components/Footer'
import ParticipantDashboard from './pages/participant/ParticipantDashboard';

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
      </Routes>
      <Footer />
    </div>
  )
}

export default App
