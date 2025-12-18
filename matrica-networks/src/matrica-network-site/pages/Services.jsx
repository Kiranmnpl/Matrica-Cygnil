import React from "react";
import "./services.css";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PT from "../assets/services/PT.png";
import VA from "../assets/services/VA.png";
import RT from "../assets/services/RT.png";
import AST from "../assets/services/AST.png";
import SCR from "../assets/services/SCR.png";
import SES from "../assets/services//SES.png";
import TH from "../assets/services/TH.png";
import SAT from "../assets/services/SAT.png";
import { useTheme } from "../context/ThemeContext";

const Services = () => {
    const { theme } = useTheme();
  const servicesData = [
    {
      id: 1,
      img: PT,
      title: "Penetration Testing",
      description:
        "Go beyond automated scans with goal-oriented, simulated cyber-attacks. We uncover critical vulnerabilities across your most essential assets including your network infrastructure, cloud environments, mobile applications, and APIs providing a clear path to remediation and a true measure of your security effectiveness.",
    },
    {
      id: 2,
      img: VA,
      title: "Vulnerability Assessment",
      description:
        "EGain a comprehensive and continuous view of your attack surface. We systematically identify, classify, and prioritize security weaknesses across your digital assets, enabling you to manage risk intelligently and allocate resources where they matter most.",
    },
    {
      id: 3,
      img: RT,
      title: "Red Teaming",
      description:
        "Put your security program to the ultimate test. Our red team conducts covert, multi-vector attack simulations that rigorously evaluate your organization's detection, response, and overall resilience against a determined, real-world adversary.",
    },
    {
      id: 4,
      img: AST,
      title: "Application Security Testing (AST)",
      description:
        "Secure the applications that power your business. We perform in-depth testing of your web, mobile, and API platforms to uncover critical security flaws, from common vulnerabilities like the OWASP Top 10 to complex business logic errors.",
    },
    {
      id: 5,
      img: SCR,
      title: "Secure Code Review",
      description:
        "Fortify your software from the inside out. Our security experts conduct a meticulous manual review of your source code to identify and remediate hidden vulnerabilities, architectural flaws, and insecure coding practices before they reach production.",
    },
    {
      id: 6,
      img: SES,
      title: "Social Engineering Simulation",
      description:
        "Your people are your first line of defense. We test and strengthen this human firewall with realistic phishing, vishing, and smishing campaigns that measure and improve security awareness and response protocols across your organization.",
    },
    {
      id: 7,
      img: TH,
      title: "Threat Hunting",
      description:
        "Find adversaries before they achieve their objectives. Our elite threat hunters proactively search your networks and endpoints for the subtle indicators of compromise (IOCs) and advanced threats that have bypassed traditional security tools.",
    },
    {
      id: 8,
      img: SAT,
      title: "Security Awareness Training ",
      description:
        "Cultivate a security-first culture. We deliver engaging and continuous security awareness training programs that empower your employees to recognize, report, and effectively defend against modern cyber threats, turning a potential weakness into a powerful asset.",
    },
  ];

  return (
    <div className="main-div">
      <Navbar />

      <div className="services-div">
        <div className="services-link">
          <Link to="/" > <span>Home</span> </Link>
          <ArrowRight size={16} />
          <Link to="/services" >Solutions</Link>
        </div>
        <h1>We Provide Services That <br /> Makes Your <span style={{ color: "#B6FDFF" }}>Data Safe</span></h1>
        <button className="view-products-btn"> View Products </button>

      </div>

      <div className="services-container">
        {/* <div className="services-header">
          <h2>Our Services</h2>
          <p>Discover what we can do for you</p>
        </div> */}

        <div className="timeline">
          <div className="timeline-line"></div>

          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            >
              {/* If item is left, content stays left and image goes to the right; vice versa for right items */}
              <div className="timeline-content">
                <div className="content-box">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>

              {/* image placed on the opposite side of the content */}
              {service.img && (
                <div className="timeline-img">
                  <img src={service.img} alt={service.title} style={theme === 'light' ? { filter: "brightness(0)" } : {}} />
                </div>
              )}

              <div className="timeline-marker"></div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
