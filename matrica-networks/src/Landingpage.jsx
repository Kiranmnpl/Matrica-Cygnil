import React, { useEffect, useRef, useState } from "react";
import "./Landingpage.css";
import Logo from "./assets/logo.png";
import psychy from "./assets/psychy.jpeg";

import suyog from "./assets/team/suyog.png";
import krishna from "./assets/team/krishna.png";
import karthik from "./assets/team/karthik.jpg";
import kiran from "./assets/team/kiran.png";
import suraj from "./assets/team/suraj.png";
import ramanand from "./assets/team/ramanand.png";
import harshitha from "./assets/team/harshitha.png";
import shradda from "./assets/team/shradda.png";
import pushpa from "./assets/team/pushpa.png";
import sunilkumar from "./assets/team/sunil.png";

import {
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
  FaArrowRight,
  FaTimes,
  FaBars,
  FaInstagram,
  FaLinkedin,
  FaLinkedinIn,
  FaFacebook,
  FaFacebookF,
} from "react-icons/fa";
import { CiInstagram, CiLinkedin, CiMail } from "react-icons/ci";
import { MdOutlineCall, MdAlarmOn, MdOutlinePersonPin } from "react-icons/md";
import { GoLocation } from "react-icons/go";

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
  {
    id: 8,
    name: "Harshitha S",
    role: "R & D",
    img: harshitha,
  },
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
const Landingpage = () => {
  const items = [1, 2, 3, 4, 5];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(5);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const visibleItems = [
    items[startIndex],
    items[(startIndex + 1) % items.length],
    items[(startIndex + 2) % items.length],
  ];

  const nextSlideTeam = () => {
    setStartIndex((prev) => (prev + 1) % team.length);
  };

  const prevSlideTeam = () => {
    setStartIndex((prev) => (prev - 1 + team.length) % team.length);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % team.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDotClickTeam = (index) => {
    setActiveIndex(index);
    if (trackRef.current) {
      trackRef.current.style.transition = "none"; // stop smooth
    }
  };

  // Generate visible items dynamically
  // const visibleItemsTeam = Array.from(
  //   { length: itemsToShow },
  //   (_, i) => team[(startIndex + i) % team.length]
  // );

  const handleDotClick = (index) => {
    setStartIndex(index);
  };
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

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
      <nav className="navbar">
        <div className="logo">
          <img src={Logo} alt="Matrica Logo" />
        </div>

        <ul className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}>
          <li onClick={() => scrollToSection("services-ctnr")} >
              
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About
            </a>
          </li>
          <li onClick={() => scrollToSection("product-ctnr")} >
            <a href="#products" onClick={() => setIsMenuOpen(false)}>
              Products
            </a>
          </li>
          {/* <li>
            <a href="#blogs" onClick={() => setIsMenuOpen(false)}>
              Blogs
            </a>
          </li> */}
          <li onClick={() => scrollToSection("footer")} >
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <span className="search-icon">
            <FaSearch />
          </span>
          <button className="contact-btn">Get in touch</button>
          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <div className="hero-container">
        <div className="hero-section">
          <h1 className="heading1">Dive-in to our</h1>
          <h1 className="heading2">CYBERSECURITY WEB</h1>
          <p className="sub-text">Looking for</p>

          <div className="hero-btn-ctnr">
            <button className="hero-btn1">Our Services</button>
            <button className="hero-btn2">Our Products</button>
          </div>
        </div>
      </div>

      <div className="services-ctnr">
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
      </div>

      <div className="carousel">
        <button className="arrow left" onClick={prevSlide}>
          <FaChevronLeft />
        </button>

        <div className="carousel-track">
          {visibleItems.map((item, index) => (
            <div key={index} className="carousel-item">
              <img src={item} className="carousel-image" />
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
              {/* <img src={item.img} alt={`item-${index}`} /> */}
            </div>
          ))}
        </div>
      </div>

      <div className="display-card">
        <div className="display-container">
          <div className="display-image "></div>
          <div className="display-image "></div>
          <div className="display-image "></div>
          <div className="display-image "></div>
          <div className="display-image "></div>
        </div>
      </div>

      <div className="product-ctnr">
        <div className="product-left">
          <h1 className="product-content1">
            Psychy OS is our new product. Go to operating system for geeks.
          </h1>
          <h1 className="product-content2">
            Hello Geeks, want some exciting flashing on your screen? Hop in to
            Psychy OS. Want to explore more? Welcome,
          </h1>
          <button className="product-btn">Get in touch</button>
        </div>
        <div className="product-right">
          <img src={psychy} alt="PSYCHY" className="product-img"/>
        </div>
      </div>

      <div className="product1-ctnr">
        <div className="product1-left"></div>

        <div className="product1-right">
          <h1 className="product1-content1">
            Cygnil is our pride, here it gets personal. Your data is private.
          </h1>
          <h1 className="product1-content2">
            Hello Geeks, want some exciting flashing on your screen? Hop in to
            Psychy OS. Want to explore more? Welcome,
          </h1>
          <button className="product1-btn">Get in touch</button>
        </div>
      </div>

      <div className="why-choose-us">
        <h1 className="wcu-title">Why Choose Us</h1>
        <h2 className="wcu-content">
          Hello Geeks, want some exciting flashing on your screen? <br/> Hop in to
          Psychy OS. Want to explore more? Welcome,
        </h2>
      </div>

      <div className="git-ctnr">
        <div className="git-left">
          <span className="git-title">Get in touch</span>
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
          <form className="contact-form">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Second Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Ph. Number" />

            <select>
              <option>Service required</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
              <option>App Development</option>
            </select>

            <textarea placeholder="Write a message"></textarea>

            <button type="submit" className="submit-btn">
              Get in touch
            </button>
          </form>
        </div>
      </div>

      <div className="team-ctnr">
        <span className="team-title">Our team</span>
        <h1 className="team-content1">
          How We've Empowered Businesses with Innovative Tech Solutions
        </h1>

        <div className="team-carousel">
          {/* <div className="team-carousel-track"> */}
          {/* <button className="team-arrow left" onClick={prevSlideTeam}>
            <FaChevronLeft />
          </button> */}
          <div className="marquee">
            <div className="marquee-track" ref={trackRef}>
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

          {/* <button className="team-arrow right" onClick={nextSlideTeam}>
            <FaChevronRight />
          </button> */}
          {/* </div> */}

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

      <footer className="footer">
        <div className="footer-container">
          {/* Contact Info */}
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
                <p>
                  Monday - Friday (24 Hrs tech support) <br />
                  9:00 am - 6:00 pm
                </p>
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

          {/* Pages */}
          <div className="footer-links">
            <h4>Pages</h4>

            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
            <a href="#">Product</a>
            <a href="#">Careers</a>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Get the latest tip for cybersecurity practices</p>

            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button>
                <FaArrowRight />
              </button>
            </div>

            <div className="newsletter-privacy">
              <input type="checkbox" className="custom-checkbox" />
              <span>By subscribing, you accept privacy policy</span>
            </div>

            <h4 className="follow">Follow Us</h4>
              <a className="social-icons" href="https://www.linkedin.com/company/matrica-networks/posts/?feedView=all" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn color="#f2f5f7" size={24} />
              </a>    {" "} 
              <a className="social-icons" href="https://www.instagram.com/matricanetworks/" target="_blank" rel="noopener noreferrer">
                <FaInstagram color="#f2f5f7" size={24} />
              </a> 
              <a className="social-icons" href="https://www.facebook.com/people/Matrica-Networks-Pvt-Ltd/61575828217559/?_rdr" target="_blank" rel="noopener noreferrer">
                <FaFacebookF color="#f2f5f7" size={24} />
              </a>
          </div>
        </div>

        <div className="footer-bottom">
          © Copyright 2025 Matrica Networks Pvt Ltd All rights reserved
        </div>
      </footer>
    </div>
  );
};
export default Landingpage;
