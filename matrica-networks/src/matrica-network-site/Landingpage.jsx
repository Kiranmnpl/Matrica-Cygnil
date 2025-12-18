import React, { useEffect, useRef, useState } from "react";
import "./Landingpage.css";
import NavbarThemed from "./component/Navbar";
import Footer from "./component/Footer";
import { useTheme } from "./context/ThemeContext.jsx";

import herorobo from "./assets/hero-robo.png";
import herofolder from "./assets/hero-folder.png";
import heroleft from "./assets/hero-left.png";
import heroright from "./assets/hero-right.png";

import psychy from "./assets/psychy.png";
import cygnil from "./assets/cygnil.png";
import psychybrowser from "./assets/psychybrowser.png";
import shellide from "./assets/Shellide.png";

import PT from "./assets/pt.png";
import VA from "./assets/va.png";
import RT from "./assets/rt.png";
import AST from "./assets/ast.png";
import SCR from "./assets/scr.png";
import SES from "./assets/ses.png";
import BBPM from "./assets/bbpm.png";
import TH from "./assets/th.png";
import SAT from "./assets/sat.png";

import { FaArrowRight } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { MdOutlineCall } from "react-icons/md";
import { GoLocation } from "react-icons/go";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CircleCheck } from "lucide-react";
import ContactForm from "./component/ContactForm";

const services = [
  {
    img: PT,
    title: "Penetration Testing",
    desc: "Uncover critical vulnerabilities through goal-based simulated cyber-attacks across networks, cloud, mobile, and APIs for effective remediation.",
  },
  {
    img: VA,
    title: "Vulnerability Assessment",
    desc: "Continuously identify, classify, and prioritize security weaknesses across your digital assets for smarter risk management and resource allocation.",
  },
  {
    img: RT,
    title: "Red Teaming",
    desc: "Test your security with covert, multi-vector red team attacks simulating real-world adversaries to assess detection and resilience.",
  },
  {
    img: AST,
    title: "Application Security Testing",
    desc: "Secure your web, mobile, and API applications with in-depth testing to uncover vulnerabilities and complex logic flaws.",
  },
  {
    img: SCR,
    title: "Secure Code Review",
    desc: "Strengthen your software with expert manual code reviews to detect and fix hidden vulnerabilities and insecure coding practices.",
  },
  {
    img: SES,
    title: "Social Engineering Simulation",
    desc: "Enhance your human firewall with phishing, vishing, and smishing simulations to boost security awareness and response readiness.",
  },
];

const tools = [
  {
    id: 1,
    name: "Penetration Testing",
    img: PT,
  },
  {
    id: 2,
    name: "Vulnerability Assessment",
    img: VA,
  },
  {
    id: 3,
    name: "Red Teaming",
    img: RT,
  },
  {
    id: 4,
    name: "Application Security Testing",
    img: AST,
  },
  {
    id: 5,
    name: "Secure Code Review",
    img: SCR,
  },
  {
    id: 6,
    name: "Social Engineering Simulation",
    img: SES,
  },
  {
    id: 7,
    name: "Bug Bounty Program",
    img: BBPM,
  },
  {
    id: 8,
    name: "Threat Hunting",
    img: TH,
  },
  {
    id: 9,
    name: "Security Awareness Training",
    img: SAT,
  },
];

const LandingpageThemed = () => {
  const { theme } = useTheme();
  const serviceTrackRef = useRef(null);
  const [serviceActiveIndex, setServiceActiveIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const track = serviceTrackRef.current;
    if (!track) return;

    const visibleCount = 3;
    const toolWidth = 100 / visibleCount;
    let currentIndex = 0;

    const slideTools = () => {
      currentIndex++;
      setServiceActiveIndex(currentIndex % tools.length);

      if (currentIndex > tools.length) {
        track.style.transition = "none";
        currentIndex = 1;
        track.style.transform = `translateX(-${toolWidth * currentIndex}%)`;
        setTimeout(() => {
          track.style.transition = "transform 0.6s ease-in-out";
        }, 50);
      } else {
        track.style.transition = "transform 0.6s ease-in-out";
        track.style.transform = `translateX(-${toolWidth * currentIndex}%)`;
      }
    };

    const interval = setInterval(slideTools, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let targetClass;
    switch (location.pathname) {
      case "/products":
        targetClass = "product-ctnr";
        break;
      case "/contact":
        targetClass = "git-ctnr";
        break;
      default:
        targetClass = null;
    }
    if (targetClass) {
      scrollToSection(targetClass);
    }
  }, [location.pathname]);

  const scrollToSection = (className) => {
    const section = document.querySelector(`.${className}`);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="container">
      <div className="nav-hero">
        <NavbarThemed />
        <div className="hero-container">
          <div className="hero-section">
            <img src={herorobo} className="herorobo" alt="Hero Robot" />
            <h1 className="heading1">
              Empowering the Future of <br />
              Digitalsecurity with <br /> <span>Intelligence, Privacy and Control</span>
            </h1>
            <img src={herofolder} className="herofolder" alt="Hero Folder" />
          </div>

          <div className="hero-section2">
            <img src={heroleft} className="heroleft" alt="Hero Left" />
            <div className="hero-mid-ctnr">
              <ul className="check-list" aria-label="Key capabilities">
                <li>
                  <CircleCheck className="circlecheck" />
                  <span>Psychyverse</span>
                </li>
                <li>
                  <CircleCheck className="circlecheck" />
                  <span>NoOps IDE</span>
                </li>
                <li>
                  <CircleCheck className="circlecheck" />
                  <span>Surf anywhere, seen nowhere</span>
                </li>
              </ul>
              <div className="hero-btn-ctnr">
                <button className="hero-btn1" onClick={() => scrollToSection("product-ctnr")}>
                  Products
                </button>
                <button className="hero-btn2" onClick={() => navigate("/services")}>
                  Services
                  <FaArrowRight size={12} />
                </button>
              </div>
              <h1>Digitalsecurity Solutions</h1>
            </div>

            <img src={heroright} className="heroright" alt="Hero Right" />
          </div>
        </div>

        <div className="service-carousel-container">
          <div className="service-carousel-wrapper">
            <div className="service-carousel-track" ref={serviceTrackRef}>
              {[...tools, ...tools.slice(0, 3)].map((tool, index) => (
                <div key={index} className="service-tool-card">
                  <img className="service-tool-card-img" src={tool.img} alt={tool.name} style={theme === 'light' ? { filter: "brightness(0)" } : {}} />
                  <span className="service-tool-card-name">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="service-carousel-dots">
            {tools.map((_, index) => (
              <div
                key={index}
                className={`dot ${serviceActiveIndex === index ? "active" : ""}`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="product-section">
        <h1 className="product-heading1">
          Security without boundaries for Everyone from Enterprises to Individuals
        </h1>
        <h1 className="product-heading2">
          We at Matrica Networks empower security without boundaries from innovators to
          international enterprises, providing comprehensive, privacy-driven digital security that
          ensures resilience and operational continuity for all.
        </h1>
        <span className="product-title">Our Products</span>
        <div className="product-ctnr" id="product-ctnr">
          <div className="product-left">
            <h1 className="product1-content1">
              Psychy Linux - A Dedicated Linux OS for Security, Privacy, Anonymity, Development,
              and Digital Forensics
            </h1>

            <h1 className="product1-content2">
              Built for everyone from developers and digital forensics experts to offensive and
              defensive security professionals Psychy delivers a powerful, privacy-first platform
              engineered to support secure, anonymous, and resilient workflows across the entire
              spectrum of cybersecurity and software innovation.
            </h1>
            <button className="product-btn" onClick={() => window.open("/psychy", "_blank")}>
              Explore Psychy
            </button>
          </div>
          <div className="product-right">
            <img src={psychy} alt="PSYCHY" className="product-img-psychy" />
          </div>
        </div>
        <hr />
        <div className="product1-ctnr">
          <div className="product1-left">
            <img src={psychybrowser} alt="Psychy-Browser" className="product-img" />
          </div>

          <div className="product1-right">
            <h1 className="product-content1">
              Psychy Browser - Choose your route and leave no trace.
            </h1>
            <h1 className="product-content2">
              Psychy Browser is an all‑in‑one private browser with built‑in search, VPN, and Tor
              for secure access across the surface web, deep web, and dark web. It offers per‑tab
              routing (VPN, Tor, Tor over VPN, or VPN over Tor), leak‑resistant networking with
              zero telemetry, and an Erase on Close mode that clears all session data on
              exit—history, cookies, cache, and keys—so nothing remains on your device.
            </h1>
            <button
              className="product1-btn"
              onClick={() => window.open("/psychyBrowser", "_blank")}
            >
              Explore Browser
            </button>
          </div>
        </div>
        <hr />
        <div className="product-ctnr">
          <div className="product-left">
            <h1 className="product-content1">Shell IDE - Where commits become releases.</h1>
            <h1 className="product-content2">
              Shell IDE is an enterprise‑grade, VS Code–based environment with integrated private
              AI for software, data, DevOps/DevSecOps, and cloud engineering. Retain your
              extensions and workflows while enabling on‑premises inference, granular policy
              controls, and zero telemetry by default. <br />
              Free for everyone accelerate delivery with AI‑assisted refactors, IaC generation,
              CI/CD automation, Kubernetes manifests, and SQL optimization in one workspace.
            </h1>
            <button className="product-btn" onClick={() => window.open("/shellIDE", "_blank")}>
              Explore IDE
            </button>
          </div>
          <div className="product-right-img">
            <img src={shellide} alt="Shell IDE" className="product-img" />
          </div>
        </div>
        <hr />
        <div className="product1-ctnr">
          <div className="product1-left">
            <img src={cygnil} alt="cygnil" className="product-img" />
          </div>

          <div className="product1-right">
            <h1 className="product1-content1">
              Cygnil - Enterprise Data Security for the Modern World
            </h1>
            <h1 className="product1-content2">
              Cygnil is Matrica's flagship cybersecurity product that safeguards users from hidden
              and intelligent attacks in audio, video, images, QR codes, and file attachments. With
              multi-layered encryption, real-time phishing detection, and secured WiFi connections,
              Cygnil delivers a comprehensive security ecosystem for Windows, macOS, Linux, Debian,
              Android, and iOS users.
            </h1>
            <button className="product1-btn"
              onClick={() => window.open("http://localhost:5000", "_blank")}
            // onClick={() => window.open(import.meta.env.VITE_CYGNIL_URL, "_blank")}
            >

              Explore Cygil</button>
          </div>
        </div>

      </div>
      <section className="cyber-container">
        <h2 className="cyber-title">Digitalsecurity Services</h2>
        <div className="cards-grid">
          {services.map((service, index) => (
            <div key={index} className="card">
              <img src={service.img} alt={service.title} style={theme === 'light' ? { filter: "brightness(0)" } : {}} />
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#" className="know-more">
                Know More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="git-section">
        <div className="git-ctnr" id="git-ctnr">
          <div className="git-left">
            <h1 className="git-content1">Start the Conversation - Reach Out Anytime</h1>
            <h1 className="git-content2">
              We're here to listen! Whether you have questions, feedback, or just want to say
              hello, feel free to reach out.
            </h1>
            <div className="git-info">
              <div className="git-info-ctnr">
                <GoLocation className="info-logo" size={20} color="black" />
                <h1 className="info-address">
                  Registered Office : #259, 27th cross, 14th main, BSK II Stage,
                  <br /> Bengaluru - 560070 <br />
                  Branch Office : #745, 15th main, 18th cross, BSK II Stage,
                  <br />
                  Bengaluru - 560070
                </h1>
              </div>
              <div className="git-info-ctnr">
                <CiMail className="info-logo" size={20} color="black" />
                <h1 className="info-address">info@matricanetworks.com</h1>
              </div>
              <div className="git-info-ctnr">
                <MdOutlineCall className="info-logo" size={20} color="black" />
                <h1 className="info-address">+91 94817 36618</h1>
              </div>
            </div>
          </div>
          <div className="git-right">
            <h2 className="form-tag">How can we help?</h2>
            <ContactForm />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LandingpageThemed;
