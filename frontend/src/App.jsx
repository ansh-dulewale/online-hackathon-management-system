import React from 'react'
import './App.css';
import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import Footer from './Components/Footer'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
