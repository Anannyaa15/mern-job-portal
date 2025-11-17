import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} JobPortal</div>
        <div className="muted">Built with MERN • Responsive UI</div>
      </div>
    </footer>
  );
}
