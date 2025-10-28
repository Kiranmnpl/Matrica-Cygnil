import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import { FaSearch, FaArrowRight, FaTimes, FaBars } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrollingUp, setIsScrollingUp] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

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

    const toggleMenu = () => setIsMenuOpen((s) => !s);

    return (
        <nav className={`navbar ${isScrollingUp ? "navbar-up" : ""}`}>
            <div className="con-sup">
                <div className="con-sup-ctnr">
                    <Link to="/support">Support</Link>
                    <Link to="/Contact">Contact</Link>
                    |
                    <span className="search-icon">
                        <FaSearch />
                    </span>
                </div>
            </div>

            <div className="nav-ctnr">
                <div className="nav-left">
                    <div className="logo">
                        <img className="logo" src={Logo} alt="Matrica Logo" />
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
                    </ul>
                </div>

                <div className="nav-actions">
                    <Link to="/get-a-quote">
                        Get a quote <FaArrowRight size={14} />
                    </Link>
                    <button className="contact-btn">Get in touch</button>
                    <button className="menu-toggle" onClick={toggleMenu}>
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
