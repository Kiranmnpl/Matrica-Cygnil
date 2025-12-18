import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import "./IDEHeader.css";

const IDEHeader = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="IDE-navbar">
            <div className="IDE-navbar-container">
                <div className="IDE-navbar-logo">
                    <span className="IDE-logo-text">ShellIDE</span>
                </div>

                <button className="IDE-menu-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <div className={`IDE-navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                    <a href="/shellIDE" className="IDE-nav-link">Home</a>
                    <a href="/shellIDE/documentation" className="IDE-nav-link">ShellIDE Documentation</a>
                    {/* <div className="language-selector">
                        <span>English</span>
                        <span className="IDE-dropdown-arrow">▼</span>
                    </div> */}
                </div>
            </div>
        </nav>
    )
}

export default IDEHeader
