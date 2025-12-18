import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import BlackLogo from "../assets/Black-Logo.png";
import { FaArrowRight, FaTimes, FaBars } from "react-icons/fa";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";
import "./navbar.css";

const NavbarThemed = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrollingUp, setIsScrollingUp] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [supportOpen, setSupportOpen] = useState(false);
    const supportRef = useRef(null);
    const { theme, toggleTheme } = useTheme();

    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY < lastScrollY) setIsScrollingUp(true);
            else if (currentScrollY > lastScrollY) setIsScrollingUp(false);
            setLastScrollY(currentScrollY);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    useEffect(() => {
        function handleDocClick(e) {
            if (supportRef.current && !supportRef.current.contains(e.target)) {
                setSupportOpen(false);
            }
        }
        document.addEventListener("click", handleDocClick);
        return () => document.removeEventListener("click", handleDocClick);
    }, []);

    const toggleMenu = () => setIsMenuOpen((s) => !s);
    const toggleSupport = () => {
        if (window.innerWidth <= 767) {
            setSupportOpen((s) => !s);
        }
    };

    return (
        <nav className={`navbar ${isScrollingUp ? "navbar-up" : ""}`}>
            <div className="nav-ctnr">
                <div className="nav-left">
                    <div className="logo">
                        <img className="logo" src={theme === 'light' ? BlackLogo : Logo} alt="Matrica Logo" onClick={() => navigate("/")} />
                    </div>

                    <ul className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}>
                        <li>
                            <Link to="/about" onClick={() => setIsMenuOpen(false)}>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/products" onClick={() => setIsMenuOpen(false)}>
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link to="/services" onClick={() => setIsMenuOpen(false)}>
                                Solutions
                            </Link>
                        </li>
                        <li>
                            <Link to="/costings" onClick={() => setIsMenuOpen(false)}>
                                Costings
                            </Link>
                        </li>
                        <li className={`nav-support ${supportOpen ? "open" : ""}`} ref={supportRef}>
                            <button
                                type="button"
                                className="support-trigger"
                                onClick={toggleSupport}
                                aria-haspopup="true"
                                aria-expanded={supportOpen}
                            >
                                Support <span className={`chev ${supportOpen ? "open" : ""}`}>▾</span>
                            </button>

                            <ul className={`support-dropdown ${supportOpen ? "open" : ""}`}>
                                <li
                                    onClick={() => {
                                        window.open("/about/support", "_blank");
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    Psychy OS
                                </li>
                                <li
                                    onClick={() => {
                                        window.open("/psychy-shell-ide", "_blank");
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    Psychy Shell IDE
                                </li>
                                <li
                                    onClick={() => {
                                        window.open("/psychy-browser", "_blank");
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    Psychy Browser
                                </li>
                                <li
                                    onClick={() => {
                                        window.open("/cygnil", "_blank");
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    Cygnil
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div className="nav-actions">
                    <Link to="/get-a-quote">
                        Get a quote <FaArrowRight size={14} />
                    </Link>
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button className="contact-btn" onClick={() => navigate("/contact")}>
                        Get in touch
                    </button>
                    <button className="menu-toggle" onClick={toggleMenu}>
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default NavbarThemed;
