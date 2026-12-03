import React from 'react'
import './App.css';
import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import Footer from './Components/Footer'
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
