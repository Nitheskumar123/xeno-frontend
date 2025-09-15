import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { AnimatePresence } from 'framer-motion'
import Register from "./pages/Register";
import Explore from './pages/Explore';
function App() {
  const isLoggedIn = Boolean(localStorage.getItem('token'))

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* ✅ Add this */}
        <Route path="/explore" element={<Explore />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App
