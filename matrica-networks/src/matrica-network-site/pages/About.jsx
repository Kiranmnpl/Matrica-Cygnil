// import { React, useEffect, useState } from 'react'
import "./about.css"
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { GoSearch } from 'react-icons/go'
import { MdOutlineHome } from 'react-icons/md'

// import suyog from "../assets/team/suyog.png";
// import karthik from "../assets/team/karthik.jpg";
// import kiran from "../assets/team/kiran.png";
// import shradda from "../assets/team/shradda.png";
// import pushpa from "../assets/team/pushpa.png";
// import sunilkumar from "../assets/team/sunil.png";
import CountUpOnView from './CountupOnview'

const About = () => {

    return (
        <div className='about-section'>
            <Navbar />

            <div className='about-ctnr'>
                <div className='about-hero-main'>
                    <div className='about-hero'>
                        <div className="about-link">
                            <Link to="/"> <span>Home</span> </Link>
                            <ArrowRight size={16} color="#f2f5f7" />
                            <Link to="/about" >About</Link>
                        </div>
                        <h1>Content for About Us <br /> Goes Here </h1>
                        <p>
                            From developers to global enterprises, <br />
                            Matrica provides end-to-end cybersecurity  <br />
                            as a service -ensuring resilience, privacy, and  <br />
                            operational continuity across your infrastructure.
                        </p>
                        <div className="about-btn">
                            <button className='abt-btn1'>Get Started</button>
                            <button className='abt-btn2'>Careers <ArrowRight size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>

            <div className='about-display-section'>
                <div className="about-display-ctnr">
                    <MdOutlineHome size={24} color='#b6fdff' />
                    <p>  </p>
                    <h3 className="display-name">
                        Products
                    </h3>
                    <h3 className="display-name ">
                        Leadership
                    </h3>
                    <h3 className="display-name ">
                        Our Story
                    </h3>
                    <h3 className="display-name">
                        Contact
                    </h3>
                    <p>  </p>
                    <GoSearch size={24} color='#b6fdff' />
                </div>
            </div>

            <div className='about-content-section'>
                <div className='about-content-main'>


                    <div className='about-content'>
                        <h1>Content for About Us <br /> Goes Here </h1>
                        <p>
                            From developers to global enterprises, <br />
                            Matrica provides end-to-end cybersecurity  <br />
                            as a service -ensuring resilience, privacy, and  <br />
                            operational continuity across your infrastructure.
                        </p>
                        <button className='abt-mid-btn1'>Get Started</button>
                    </div>
                </div>
            </div>

            {/* <div className='about-team'>
                <h1 className='team-header'>Our Team</h1>

                <div className='about-team-ctnr'>
                    <div className='profile-card'>
                        <img src={suyog} alt='profile-image' />
                        <div className='profile-details'>
                            <h1>Suyog L </h1>
                            <p> Co-founder, <br /> Cybersecurity Engg </p>
                        </div>
                    </div>
                    <div className='profile-card'>
                        <img src={karthik} alt='profile-image' />
                        <div className='profile-details'>
                            <h1>Karthik N K </h1>
                            <p> Financial Advisor </p>
                        </div>
                    </div>
                    <div className='profile-card'>
                        <img src={kiran} alt='profile-image' />
                        <div className='profile-details'>
                            <h1>Kiran Kumar R </h1>
                            <p> Front-end Developer </p>
                        </div>
                    </div>
                    <div className='profile-card'>
                        <img src={shradda} alt='profile-image' />
                        <div className='profile-details'>
                            <h1>Shraddha S </h1>
                            <p> DevOps Engineer </p>
                        </div>
                    </div>
                </div>

                <div className='accomplishment-section'>
                    <h1 className='accomplishment-header'>Accomplishments</h1>
                    <div className="accomplishment-ctnr">
                        <div className="accomplishment-count">
                            <CountUpOnView end={12000} />
                            <p>IT Cybersecurity solutions</p>
                        </div>
                        <div className="accomplishment-count">
                            <CountUpOnView end={4} />
                            <p>Complete Red team service</p>
                        </div>
                        <div className="accomplishment-count">
                            <CountUpOnView end={900} />
                            <p>OS Downloads</p>
                        </div>
                        <div className="accomplishment-count">
                            <CountUpOnView end={79000} />
                            <p>Personalized codes for IT</p>
                        </div>
                        <div className="accomplishment-count">
                            <CountUpOnView end={50} />
                            <p>Client with 5 stars</p>
                        </div>
                    </div>
                </div>
            </div> */}

            <div className='vision-section'>

            </div>

            <div className='footer-about-ctnr'>
                <div className='footer-about-hero-main'>
                    <div className='footer-about-hero'>
                        <h1>Start Your Career With Us </h1>
                        <p>
                            From developers to global enterprises, <br />
                            Matrica provides end-to-end cybersecurity  <br />
                            as a service -ensuring resilience, privacy, and  <br />
                            operational continuity across your infrastructure.
                        </p>
                        <button className='footer-abt-btn1'>Apply</button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default About


