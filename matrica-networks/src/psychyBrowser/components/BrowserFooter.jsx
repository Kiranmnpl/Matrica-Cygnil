import React from 'react'
import './BrowserFooter.css';

const BrowserFooter = () => {
  return (
    <footer className="browser-footer">
      <div className="browser-footer-main">
        <div className="browser-footer-container">
          <div className="browser-footer-logo-section">
            <div className="browser-footer-logo">
              <div className="browser-footer-logo-icon">🌍</div>
            </div>
            <span className="browser-footer-logo-text">PsychyBrowser</span>
          </div>

          <div className="browser-footer-links-wrapper">
            <div className="browser-footer-column">
              <h3>Services</h3>
              <a href="#dashboard">Dashboard</a>
            </div>
            <div className="browser-footer-column">
              <h3>Help</h3>
              <a href="#support">Help & support</a>
              <a href="#blogs">PsychyBrowser Blogs</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="browser-footer-column">
              <h3>Legal</h3>
              <a href="#security">Security</a>
              <a href="/psychyBrowser/privacypolicy">Privacy Policy</a>
              <a href="/psychyBrowser/termsandconditions">Terms of services</a>
            </div>
          </div>
        </div>
      </div>

      <div className="browser-footer-bottom">
        <p>&copy; 2025 PsychyBrowser by Psych Corp<br />All rights reserved</p>
      </div>
    </footer>
  );
}

export default BrowserFooter;
