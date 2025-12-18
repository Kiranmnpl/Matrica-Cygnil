import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import "./BrowserHeader.css"

const BrowserHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="browser-header">
      <div className="browser-header-container">
        <div className="browser-logo">
          <div className="browser-logo-icon">🌍</div>
          <span className="browser-logo-text">PsychyBrowser</span>
        </div>

        <button
          className="browser-mobile-menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} color="#fff" /> : <Menu size={22} color="#fff" />}
        </button>

        <nav className={`browser-nav ${isMenuOpen ? 'browser-nav-open' : ''}`}>
          <button onClick={() => scrollToSection('privacy')} className="browser-nav-link">
            PRIVACY
          </button>
          <button onClick={() => scrollToSection('modes')} className="browser-nav-link">
            MODES
          </button>
          <button onClick={() => scrollToSection('productivity')} className="browser-nav-link">
            PRODUCTIVITY
          </button>
          <button className="browser-download-btn">Download</button>
        </nav>
      </div>
    </header>
  );
}

export default BrowserHeader
