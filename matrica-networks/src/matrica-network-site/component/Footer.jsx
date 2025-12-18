import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    GoLocation,
} from "react-icons/go";
import { MdAlarmOn, MdOutlinePersonPin } from "react-icons/md";
import { FaArrowRight, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./footer.css";
import { useTheme } from "../context/ThemeContext";
const API_BASE = (import.meta && import.meta.env && import.meta.env.VITE_API_BASE) || "http://localhost:8000";

const Footer = () => {
    const { theme } = useTheme();
    const [email, setEmail] = useState("");
    const [acceptedPolicy, setAcceptedPolicy] = useState(false);
    const [loading, setLoading] = useState(false);
    const isValid = email.includes("@") && acceptedPolicy;

    // const handleSubscribe = async () => {
    //     if (!isValid || loading) return;

    //     console.log("Attempting to subscribe:", email);

    //     setLoading(true);
    //     try {
    //         const url = `${API_BASE}/newsletter/subscribe`;
    //         const res = await fetch(url, {
    //             method: "POST",
    //             headers: {
    //                 "Content-Type": "application/json"
    //             },
    //             body: JSON.stringify({ email })
    //         });

    //         // handle non-OK responses first
    //         if (!res.ok) {
    //             const text = await res.text();
    //             const error = text || res.statusText || `HTTP ${res.status}`;
    //             console.error("Subscribe failed:", error);
    //             alert(`Subscribe failed: ${error}`);
    //             setLoading(false);
    //             return;
    //         }

    //         // attempt to parse JSON; if invalid/empty, fall back to text
    //         let data;
    //         try {
    //             data = await res.json();
    //         } catch {
    //             const txt = await res.text().catch(() => "");
    //             console.warn("Response not JSON; received:", txt);
    //             data = { status: "subscribed", email };
    //         }

    //         console.log("Backend Response:", data);

    //         if (data.status === "subscribed") {
    //             console.log("Subscription Successful:", email);
    //             alert("Successfully subscribed!");
    //             setEmail("");
    //             setAcceptedPolicy(false);
    //         } else {
    //             console.error("Subscription Error:", data.error);
    //             alert("Error: " + data.error);
    //         }
    //     } catch (err) {
    //         console.error("Network Error:", err);
    //         alert("Network error, check console.");
    //     }

    //     setLoading(false);
    // };

    const handleSubscribe = async () => {
        if (!isValid || loading) return;

        console.log("📩 Attempting newsletter subscribe...");
        console.log("➡️ Email entered:", email);

        setLoading(true);

        try {
            const url = `${API_BASE}/newsletter/subscribe`;
            console.log("🌐 Sending POST request to:", url);

            const payload = { email };
            console.log("📦 Payload:", payload);

            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            console.log("🔍 Response status:", res.status);

            // Prevent crashing if response is empty
            let data;
            try {
                data = await res.json();
            } catch {
                console.warn("⚠️ Response was not valid JSON");
                data = { status: "subscribed" };
            }

            console.log("📥 Backend Response:", data);

            if (data.status === "subscribed") {
                console.log("✅ Subscription successful:", email);
                alert("Successfully subscribed!");
                setEmail("");
                setAcceptedPolicy(false);
            } else {
                console.error("❌ Subscription failed:", data.error);
                alert("Error: " + data.error);
            }

        } catch (err) {
            console.error("🌐 Network Error:", err);
            alert("Network error — check console for details.");
        }

        setLoading(false);
    };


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

                {/* Newsletter Section */}
                <div className="footer-newsletter">
                    <h4>Newsletter</h4>
                    <p>
                        Get the latest tip for <br /> digitalsecurity practices
                    </p>

                    <div className="newsletter-form">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <button
                            onClick={handleSubscribe}
                            disabled={!isValid || loading}
                            style={{
                                opacity: isValid ? 1 : 0.5,
                                cursor: isValid ? "pointer" : "not-allowed"
                            }}
                        >
                            <FaArrowRight />
                        </button>
                    </div>

                    <div className="newsletter-privacy">
                        <input
                            type="checkbox"
                            className="custom-checkbox"
                            checked={acceptedPolicy}
                            onChange={() => setAcceptedPolicy(!acceptedPolicy)}
                        />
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
                        <FaLinkedinIn size={24} style={theme === 'light' ? { filter: "brightness(0)" } : { color: "#f2f5f7" }} />
                    </a>
                    <a
                        className="social-icons"
                        href="https://www.instagram.com/matricanetworks/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaInstagram size={24} style={theme === 'light' ? { filter: "brightness(0)" } : { color: "#f2f5f7" }} />
                    </a>
                    <a
                        className="social-icons"
                        href="https://wa.me/9481736618"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaWhatsapp size={24} style={theme === 'light' ? { filter: "brightness(0)" } : { color: "#f2f5f7" }} />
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
