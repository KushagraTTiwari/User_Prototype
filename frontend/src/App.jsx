import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './componennts/Navbar.jsx';
import Login from './pages/login/Login.jsx';
import Register from './pages/register/Register.jsx';
import Profile from './pages/profile/Profile.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <div className="bg-gray-100">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/" element={<div className="flex items-center justify-center h-screen">Welcome!</div>} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;