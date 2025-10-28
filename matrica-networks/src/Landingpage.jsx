import React, { useEffect, useRef, useState } from "react";
import "./Landingpage.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

import herorobo from "./assets/hero-robo.png";
import herofolder from "./assets/hero-folder.png";
import heroleft from "./assets/hero-left.png";
import heroright from "./assets/hero-right.png";

import psychy from "./assets/psychy.png";
import cygnil from "./assets/cygnil.png";
import psychybrowser from "./assets/psychybrowser.png";
import shellide from "./assets/Shellide.png";
// import shellide from "./assets/shellide.png";

import suyog from "./assets/team/suyog.png";
import krishna from "./assets/team/krishna.png";
import karthik from "./assets/team/karthik.jpg";
import kiran from "./assets/team/kiran.png";
import suraj from "./assets/team/suraj.png";
import ramanand from "./assets/team/ramanand.png";
import shradda from "./assets/team/shradda.png";
import pushpa from "./assets/team/pushpa.png";
import sunilkumar from "./assets/team/sunil.png";

import PT from "./assets/pt.png";
import VA from "./assets/va.png";
import RT from "./assets/rt.png";
import AST from "./assets/ast.png";
import SCR from "./assets/scr.png";
import SES from "./assets/pt.png";
import BBPM from "./assets/va.png";
import TH from "./assets/rt.png";
import SAT from "./assets/ast.png";


import {
  FaChevronRight,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { MdOutlineCall, MdAlarmOn, MdOutlinePersonPin } from "react-icons/md";
import { GoLocation } from "react-icons/go";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CheckIcon, CircleCheck, icons, Search, SearchIcon } from "lucide-react";
import ContactForm from "./component/ContactForm";

const API_URL = "/api/submit";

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

const team = [
  { id: 1, name: "Pushpa L", role: "Director", img: pushpa },
  { id: 2, name: "Sunil Kumar", role: "Director", img: sunilkumar },
  {
    id: 3,
    name: "Suyog L",
    role: "Co-Founder, Cybersecurity Engg",
    img: suyog,
  },
  {
    id: 4,
    name: "Krishna S",
    role: "Co-Founder, CEO",
    img: krishna,
  },
  { id: 5, name: "Kiran Kumar R", role: "Front-end Developer", img: kiran },
  { id: 6, name: "Suraj A", role: "Backend developer", img: suraj },
  { id: 7, name: "Ramanand S", role: "DevOps Engineer", img: ramanand },
  // {
  //   id: 8,
  //   name: "Harshitha S",
  //   role: "Research & Development",
  //   img: harshitha,
  // },
  {
    id: 9,
    name: "Shradda P",
    role: "Database Engineer",
    img: shradda,
  },
  {
    id: 10,
    name: "Karthik N K",
    role: "Financial Advisor",
    img: karthik,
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

const Landingpage = () => {

  const [activeIndex, setActiveIndex] = useState(0);
  const serviceTrackRef = useRef(null);
  const teamTrackRef = useRef(null);
  const [serviceActiveIndex, setServiceActiveIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const [selected, setSelected] = useState("");
  const [selectOpen, setSelectOpen] = useState(false);
  const [openParent, setOpenParent] = useState(null);
  const selectRef = React.useRef(null);
  const [lastScrollY, setLastScrollY] = useState(0);


  const handleSelect = (item) => {
    setSelected(item);
    // close dropdown after selection
    setSelectOpen(false);
    setOpenParent(null);
  };

  // close dropdown on outside click or escape
  React.useEffect(() => {
    function handleDocClick(e) {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setSelectOpen(false);
        setOpenParent(null);
      }
    }

    function handleEsc(e) {
      if (e.key === "Escape") {
        setSelectOpen(false);
        setOpenParent(null);
      }
    }

    document.addEventListener("click", handleDocClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("click", handleDocClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);
  // const nextSlide = () => {
  //   setStartIndex((prev) => (prev + 1) % items.length);
  // };

  // const prevSlide = () => {
  //   setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  // };

  // const visibleItems = [
  //   items[startIndex],
  //   items[(startIndex + 1) % items.length],
  //   items[(startIndex + 2) % items.length],

  // ];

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
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % team.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let targetClass;
    switch (location.pathname) {
      case '/about':
        targetClass = 'services-ctnr';
        break;
      case '/products':
        targetClass = 'product-ctnr';
        break;
      case '/contact':
        targetClass = 'git-ctnr';  // Or 'git-ctnr' if that's your contact section
        break;
      default:
        targetClass = null;
    }
    if (targetClass) {
      scrollToSection(targetClass);
    }
  }, [location.pathname]);

  const handleDotClickTeam = (index) => {
    setActiveIndex(index);
    if (teamTrackRef.current) {
      teamTrackRef.current.style.transition = "none"; // stop smooth
    }
  };

  // const handleDotClick = (index) => {
  //   setStartIndex(index);
  // };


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
        <Navbar />
        <div className="hero-container">
          <div className="hero-section">
            <img src={herorobo} className="herorobo" />
            <h1 className="heading1">Empowering the Future of <br />Digitalsecurity with <br /> <span >Intelligence, Privacy and Control</span> </h1>
            <img src={herofolder} className="herofolder" />
          </div>

          <div className="hero-section2">
            <img src={heroleft} className="heroleft" />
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
                <button className="hero-btn1" onClick={() => scrollToSection("product-ctnr")}
                >Products</button>
                <button className="hero-btn2" onClick={() => navigate("/services")}>Services
                  <FaArrowRight size={12} />
                </button>
              </div>
              <h1>Digitalsecurity Solutions</h1>
            </div>

            <img src={heroright} className="heroright" />

          </div>
        </div>

        {/* <div className="carousel">
          <button className="arrow left" onClick={prevSlide}>
            <FaChevronLeft />
          </button>

          <div className="carousel-track">
            {visibleItems.map((item, index) => (
              <div key={index} className="carousel-item">
                <img src={item.img} className="carousel-image" />
                <p className="carousel-name" >{item.name}</p>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={nextSlide}>
            <FaChevronRight />
          </button>

          <div className="carousel-dots">
            {items.map((_, index) => (
              <div
                key={index}
                className={`dot ${startIndex === index ? "active" : ""}`}
                onClick={() => handleDotClick(index)}
              >
              </div>
            ))}
          </div>
        </div> */}

        <div className="service-carousel-container">
          <div className="service-carousel-wrapper">
            <div className="service-carousel-track" ref={serviceTrackRef}>
              {[...tools, ...tools.slice(0, 3)].map((tool, index) => (
                <div key={index} className="service-tool-card">
                  <img
                    className="service-tool-card-img"
                    src={tool.img}

                  />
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

        {/* <div className="services-ctnr" id="services-ctnr">
        <div className="services-left">
          <span className="section-title">Our Services</span>
          <h1 className="services-content1">
            Comprehensive, Reliable Services Crafted to Exceed Your Expectations
          </h1>
          <h1 className="services-content2">
            From personalized solutions to expert execution, we prioritize
            quality, reliability, and customer satisfaction in everything we do.
            Let us be your trusted partner in achieving success.
          </h1>
        </div>
        <div className="services-right"></div>
        </div> */}

      </div>

      {/* <div className="display-card">
        <h1>Trusted Entities</h1>
        <div className="display-container">
          <div className="display-image ">
            <img src=" " alt="Dummy-Logo" />
          </div>
          <div className="display-image ">
            <img src=" " alt="Dummy-Logo" />
          </div>
          <div className="display-image ">
            <img src=" " alt="Dummy-Logo" />
          </div>
          <div className="display-image ">
            <img src=" " alt="Dummy-Logo" />
          </div>
          <div className="display-image ">
            <img src=" " alt="Dummy-Logo" />
          </div>
        </div>
      </div> */}

      {/* <div className="product-section">
        <h1 className="product-heading1" > Security without boundaries for Everyone from Enterprises to Individuals </h1>
        <h1 className="product-heading2" >
          We at Matrica Networks empower security without boundaries from innovators to international enterprises,
          providing comprehensive, privacy-driven digital security that ensures resilience and operational continuity for all.
        </h1>
        <span className="product-title">Our Products</span>
        <div className="product-ctnr" id="product-ctnr">
          <div className="product-left">
            <h1 className="product1-content1"> Psychy Linux - A Dedicated Linux OS for Security, Privacy, Anonymity, Development, and Digital Forensics</h1>

            <h1 className="product1-content2">
              Built for everyone from developers and digital forensics experts to offensive and defensive security professionals Psychy delivers a powerful, privacy-first platform engineered to support secure, anonymous, and resilient workflows across the entire spectrum of cybersecurity and software innovation.
            </h1>
            <button
              className="product-btn"
              onClick={() => window.open('/psychy', '_blank')} >
              Explore Psychy
            </button>
          </div >
          <div className="product-right">
            <img src={psychy} alt="PSYCHY" className="product-img-psychy" />
          </div>
        </div >
        <hr />
        <div className="product1-ctnr">
          <div className="product1-left">
            <img
              src={psychybrowser}
              alt="Psychy-Browser"
              className="product-img"
            />
          </div>

          <div className="product1-right">
            <h1 className="product-content1"> Psychy Browser - Choose your route and leave no trace. </h1>
            <h1 className="product-content2">
              Psychy Browser is an all‑in‑one private browser with built‑in search, VPN, and Tor for secure access across the surface web, deep web, and dark web. It offers per‑tab routing (VPN, Tor, Tor over VPN, or VPN over Tor), leak‑resistant networking with zero telemetry, and an Erase on Close mode that clears all session data on exit—history, cookies, cache, and keys—so nothing remains on your device.
            </h1>
          </div>
        </div>
        <div className="bottom-link">
          <a href="#">Secure Your Infrastructure <ArrowRight size={18} /></a>
        </div>
      </div> */}
      <div className="product-section">
        <h1 className="product-heading1" > Security without boundaries for Everyone from Enterprises to Individuals </h1>
        <h1 className="product-heading2" >
          We at Matrica Networks empower security without boundaries from innovators to international enterprises,
          providing comprehensive, privacy-driven digital security that ensures resilience and operational continuity for all.
        </h1>
        <span className="product-title">Our Products</span>
        <div className="product-ctnr" id="product-ctnr">
          <div className="product-left">
            <h1 className="product1-content1"> Psychy Linux - A Dedicated Linux OS for Security, Privacy, Anonymity, Development, and Digital Forensics</h1>

            <h1 className="product1-content2">
              Built for everyone from developers and digital forensics experts to offensive and defensive security professionals Psychy delivers a powerful, privacy-first platform engineered to support secure, anonymous, and resilient workflows across the entire spectrum of cybersecurity and software innovation.
            </h1>
            <button
              className="product-btn"
              onClick={() => window.open('/psychy', '_blank')} >
              Explore Psychy
            </button>
          </div >
          <div className="product-right">
            <img src={psychy} alt="PSYCHY" className="product-img-psychy" />
          </div>
        </div >
        <hr />
        <div className="product1-ctnr">
          <div className="product1-left">
            <img
              src={psychybrowser}
              alt="Psychy-Browser"
              className="product-img"
            />
          </div>

          <div className="product1-right">
            <h1 className="product-content1"> Psychy Browser - Choose your route and leave no trace. </h1>
            <h1 className="product-content2">
              Psychy Browser is an all‑in‑one private browser with built‑in search, VPN, and Tor for secure access across the surface web, deep web, and dark web. It offers per‑tab routing (VPN, Tor, Tor over VPN, or VPN over Tor), leak‑resistant networking with zero telemetry, and an Erase on Close mode that clears all session data on exit—history, cookies, cache, and keys—so nothing remains on your device.
            </h1>
            <button className="product1-btn"
            >Explore Browser</button>
          </div >
        </div >
        <hr />
        <div className="product-ctnr">
          <div className="product-left">
            <h1 className="product-content1"> Shell IDE -  Where commits become releases. </h1>
            <h1 className="product-content2">
              Shell IDE is an enterprise‑grade, VS Code–based environment with integrated private AI for software, data, DevOps/DevSecOps, and cloud engineering.
              Retain your extensions and workflows while enabling on‑premises inference, granular policy controls, and zero telemetry by default. <br />
              Free for everyone accelerate delivery with AI‑assisted refactors, IaC generation, CI/CD automation, Kubernetes manifests, and SQL optimization in one workspace.
            </h1>
            <button className="product-btn">Explore IDE</button>
          </div>
          <div className="product-right-img">
            <img src={shellide} alt="cygnil" className="product-img" />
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
              Cygnil is Matrica’s flagship cybersecurity product that safeguards users from hidden and intelligent attacks in audio, video, images, QR codes, and file attachments. With multi-layered encryption, real-time phishing detection, and secured WiFi connections, Cygnil delivers a comprehensive security ecosystem for Windows, macOS, Linux, Debian, Android, and iOS users.
            </h1>
            <button className="product1-btn">Explore Cygil</button>
          </div>
        </div>
      </div >
      <section className="cyber-container">
        <h2 className="cyber-title">Digitalsecurity Services</h2>
        <div className="cards-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card ${index % 2 === 0 ? "odd-card" : "even-card"}`}
            >
              <img src={service.img} />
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
            <h1 className="git-content1">
              Start the Conversation - Reach Out Anytime
            </h1>
            <h1 className="git-content2">
              We're here to listen! Whether you have questions, feedback, or just
              want to say hello, feel free to reach out.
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

            {/* <form className="contact-form">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Second Name" />
              <input type="email" placeholder="Email" />
              <input type="tel" placeholder="Ph. Number" />

              <div className="custom-select" ref={selectRef}>
                <button
                  type="button"
                  className={`select-btn ${selectOpen ? "open" : ""}`}
                  onClick={() => setSelectOpen((s) => !s)}
                  aria-haspopup="true"
                  aria-expanded={selectOpen}
                >
                  {selected || "Select Service"} <FaChevronDown className="chev" />
                </button>

                <ul className={`dropdown ${selectOpen ? "open" : ""}`}>
                  <li
                    className="dropdown-parent"
                    onClick={() => setOpenParent((p) => (p === "Services" ? null : "Services"))}
                    aria-expanded={openParent === "Services"}
                    role="button"
                    tabIndex={0}
                  >
                    <span>Services</span>
                    <FaChevronRight color="#757575" />
                    <ul className={`submenu ${openParent === "Services" ? "open" : ""}`}>
                      {[
                        "Penetration Testing",
                        "Vulnerability Assessment",
                        "Red Teaming",
                        "Application Security Testing(AST)",
                        "Secure Code Review",
                        "Social Engineering Simulation",
                        "Threat Hunting",
                        "Security Awareness Training",
                      ].map((service) => (
                        <li
                          key={service}
                          onClick={() => handleSelect(service)}
                        >
                          {service}
                        </li>
                      ))}
                    </ul>
                  </li>

                  <li
                    className="dropdown-parent"
                    onClick={() => setOpenParent((p) => (p === "Products" ? null : "Products"))}
                    aria-expanded={openParent === "Products"}
                    role="button"
                    tabIndex={0}
                  >
                    <span>Products</span>
                    <FaChevronRight color="#757575" />
                    <ul className={`submenu ${openParent === "Products" ? "open" : ""}`}>
                      {[
                        "Psychy OS",
                        "Psychy Browser",
                        "Psychy Shell IDE",
                        "Cygnil",
                      ].map((product) => (
                        <li key={product} onClick={() => handleSelect(product)}>
                          {product}
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </div>

              <textarea placeholder="Write a message"></textarea>

              <button type="submit" className="submit-btn">
                Get in touch
              </button>
            </form> */}
          </div>
        </div>

        <div className="team-ctnr">
          <span className="team-title">Our team</span>
          <h1 className="team-content1">
            How We've Empowered Businesses with Innovative Tech Solutions
          </h1>

          <div className="team-carousel">

            <div className="marquee">
              <div className="marquee-track" ref={teamTrackRef}>
                {team.concat(team).map((member, index) => (
                  <div key={index} className="team-carousel-item">
                    <div className="team-img-box">
                      <img
                        src={member.img}
                        alt={member.name}
                        className="team-img"
                      />
                    </div>
                    <p className="team-role">
                      <span className="team-dot-symbol">●</span> {member.role}
                    </p>
                    <h3 className="team-name">{member.name}</h3>
                  </div>
                ))}
              </div>
            </div>



            <div className="team-carousel-dots">
              {team.map((_, index) => (
                <span
                  key={index}
                  className={`team-dot ${activeIndex === index ? "active" : ""}`}
                  onClick={() => handleDotClickTeam(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* <div className="service">
        <div className="service1">Service 1</div>
        <div className="service1">Service 2</div>
        <div className="service1">Service 3</div>
        <div className="service1">Service 4</div>
        <div className="service1">Service 5</div>
      </div>

      <div className="team-ctnr">
        <h1 className="team-content1">About us</h1>
      </div> */}

      <Footer />
    </div >
  );
};
export default Landingpage;
