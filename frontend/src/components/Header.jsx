import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div className="logo">JP</div>
          <div>
            <Link to="/" className="brand-title">JobPortal</Link>
            <div className="brand-sub">Find great people. Fast.</div>
          </div>
        </div>

        <nav className="nav">
          <Link className="nav-link" to="/jobs">Jobs</Link>
          <Link className="nav-link" to="/jobs?type=remote">Remote</Link>
          {!user && <Link to="/login" className="btn btn-outline">Sign in</Link>}
          {!user && <Link to="/register" className="btn btn-primary">Get started</Link>}
          {user && user.role === 'candidate' && <Link to="/candidate/applications" className="nav-link">Applications</Link>}
          {user && user.role === 'recruiter' && <Link to="/recruiter/dashboard" className="nav-link">Dashboard</Link>}
          {user && <button className="btn btn-outline" onClick={onLogout}>Logout</button>}
        </nav>
      </div>
    </header>
  );
}
