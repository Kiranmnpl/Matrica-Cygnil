import React from "react";
import { Link } from "react-router-dom";
import {
    GoLocation,
} from "react-icons/go";
import { MdAlarmOn, MdOutlinePersonPin } from "react-icons/md";
import { FaArrowRight, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-col">
                    <div className="footer-item">
                        <GoLocation className="footer-icon" />
                        <div>
                            <h4>Location</h4>
                            <p>
                                Registered Office : #259, 27th cross, 14th main, BSK II Stage,
                                <br />
                                Bengaluru - 560070 <br />
                                Branch Office : #745, 15th main, 18th cross, BSK II Stage,
                                <br />
                                Bengaluru - 560070
                            </p>
                        </div>
                    </div>

                    <div className="footer-item">
                        <MdAlarmOn className="footer-icon" />
                        <div>
                            <h4>Work Hours</h4>
                            <p>Tech Support : 24/7</p>
                        </div>
                    </div>

                    <div className="footer-item">
                        <MdOutlinePersonPin className="footer-icon" />
                        <div>
                            <h4>Contact Us</h4>
                            <p>info@matricanetworks.com</p>
                            <p>+91 94817 36618</p>
                        </div>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Pages</h4>

                    <Link to="/about">About</Link>
                    <Link to="/products">Product</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/services">Services</Link>
                </div>

                <div className="footer-newsletter">
                    <h4>Newsletter</h4>
                    <p>
                        Get the latest tip for <br /> digitalsecurity practices
                    </p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter your email" />
                        <button>
                            <FaArrowRight />
                        </button>
                    </div>
                    <div className="newsletter-privacy">
                        <input type="checkbox" className="custom-checkbox" />
                        <span>
                            By subscribing, <br /> you accept privacy policy
                        </span>
                    </div>
                    <h4 className="follow">Follow Us</h4>
                    <a
                        className="social-icons"
                        href="https://www.linkedin.com/company/matrica-networks/posts/?feedView=all"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedinIn color="#f2f5f7" size={24} />
                    </a>
                    <a
                        className="social-icons"
                        href="https://www.instagram.com/matricanetworks/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaInstagram color="#f2f5f7" size={24} />
                    </a>
                    <a
                        className="social-icons"
                        href="https://wa.me/9481736618"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaWhatsapp color="#f2f5f7" size={24} />
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <h1>© Copyright 2025 Matrica Networks Pvt Ltd All rights reserved</h1>
                <Link to="/privacy" className="footer-link">
                    Privacy Policy
                </Link>
                <span> | </span>
                <Link to="/terms" className="footer-link">
                    Terms & Conditions
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
