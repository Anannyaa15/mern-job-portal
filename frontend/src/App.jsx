// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobPage from './pages/JobPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import CandidateProfile from './pages/Candidate/Profile';
import CandidateApplications from './pages/Candidate/Applications';
import RecruiterDashboard from './pages/Recruiter/Dashboard';
import PostJob from './pages/Recruiter/PostJob';

import { setAccessToken } from './services/api';

export default function App() {
  const [user, setUser] = useState(null);

  function handleAuth(token, userInfo) {
    // set token for API instance and store user object in state
    setAccessToken(token);
    setUser(userInfo);
  }

  function handleLogout() {
    // clear token and user info
    setAccessToken(null);
    setUser(null);
    // optionally call logout endpoint here
  }

  return (
    <div className="app-root">
      <Header user={user} onLogout={handleLogout} />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobPage />} />
          <Route path="/login" element={<Login onAuth={handleAuth} />} />
          <Route path="/register" element={<Register onAuth={handleAuth} />} />
          <Route path="/Candidate/profile" element={<CandidateProfile />} />
          <Route path="/Candidate/applications" element={<CandidateApplications />} />
          <Route path="/Recruiter/dashboard" element={<RecruiterDashboard />} />
          <Route path="/Recruiter/post-job" element={<PostJob />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}