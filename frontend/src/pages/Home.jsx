// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// Remote-friendly defaults — these work immediately. Replace with /images/... if you add local assets in public/images/.
const HERO_IMG = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop';
const ILLU_IMG = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop';
const LOGOS = [
  'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo,_revised_2016.svg',
  'https://www.vhv.rs/dpng/d/584-5848619_alibaba-alibaba-group-hd-png-download.png',
  'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
  'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg'
];

export default function Home() {
  return (
    <div>
      <section className="hero-landing">
        <div className="hero-inner container">
          <div className="hero-left">
            <div className="eyebrow">Hiring & applying — made delightful</div>

            <h1>Find your next role — or the perfect hire.</h1>

            <p className="hero-sub">
              Search fast, apply in minutes, and manage applicants with a beautiful recruiter dashboard.
              Trusted by teams around the world.
            </p>

            <div className="hero-actions">
              <Link to="/jobs" className="btn btn-primary">Browse jobs</Link>
              <Link to="/register" className="btn btn-outline" style={{ marginLeft: 12 }}>Get started</Link>
            </div>

            <div className="trusted">
              <div className="muted" style={{ marginTop: 18 }}>Featured companies</div>
              <div className="logo-row" role="list">
                {LOGOS.map((src, i) => (
                  <img key={i} src={src} alt={`company-${i}`} className="logo-small" />
                ))}
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <img src={HERO_IMG} alt="team working" className="hero-photo" />
              <div className="hero-card-body">
                <h4 style={{ margin: 0 }}>Frontend Engineer — Remote</h4>
                <div className="muted" style={{ marginTop: 6 }}>Stripe • Remote • Full-time</div>
                <div style={{ marginTop: 12 }}>
                  <Link to="/jobs" className="btn btn-primary btn-sm">View role</Link>
                </div>
              </div>
            </div>

            <img src={ILLU_IMG} alt="illustration" className="hero-illustration" />
          </div>
        </div>
      </section>

      <section className="container section how-it-works">
        <div className="card grid-3">
          <div className="step">
            <div className="step-num">1</div>
            <h4>Create account</h4>
            <p className="muted">Sign up as a candidate or a recruiter in seconds.</p>
          </div>

          <div className="step">
            <div className="step-num">2</div>
            <h4>Post jobs</h4>
            <p className="muted">Recruiters create rich job posts and review applicants easily.</p>
          </div>

          <div className="step">
            <div className="step-num">3</div>
            <h4>Apply quickly</h4>
            <p className="muted">Candidates apply with a resume & cover letter — fast.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="card">
          <h3>Trusted by teams building the future</h3>
          <div className="companies-grid" style={{ marginTop: 12 }}>
            {LOGOS.map((l, i) => (
              <div className="company-pill" key={i}>
                <img src={l} alt={`logo-${i}`} style={{ height: 18 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}