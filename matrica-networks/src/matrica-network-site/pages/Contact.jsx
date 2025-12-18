import React from 'react'
import "./contact.css"
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ContactUsImage from "../assets/contact-us-image.png"

const Contact = () => {
    return (
        <div className='contact-ctnr'>
            <Navbar />

            <div className="contact-div">

                <div className="contact-link">
                    <Link to="/" > <span>Home</span> </Link>
                    <ArrowRight size={16} color='#f2f5f7' />
                    <Link to="/contact" >Contact</Link>
                </div>
                <div className='contact-details'>
                    {/* <div className='contact-details'> */}
                    <form className="contact-form">

                        <h1>We'd Love to Help</h1>
                        <p>We’re a full service agency with experts ready to help. <br /> We’ll get in touch within 24 hours.</p>


                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <input type="text" placeholder="First Name" />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <input type="text" placeholder="Last Name" />
                            </div>
                        </div>

                        <div className="form-groups">
                            <label>Email</label>
                            <input type="email" placeholder="Enter your email" />
                        </div>

                        <div className="form-groups">
                            <label> Phone Number</label>
                            <input type="tel" placeholder="IN | Enter your number" />
                        </div>

                        <div className="form-groups">
                            <label>Message</label>
                            <textarea placeholder="Enter your message"></textarea>
                        </div>

                        <div className="checkbox-container">
                            <input type="checkbox" />
                            <span className="checkmark"></span>

                            <label >
                                You agree to our friendly privacy policy.
                            </label>
                        </div>

                        <button type="submit" className="contact-submit-btn">Send Message</button>
                    </form>

                    {/* </div> */}
                    <div className='contact-image'>
                        <img src={ContactUsImage} alt="Contact Us Preview" />
                    </div>
                </div>
            </div>
            <Footer />

        </div>
    )
}

export default Contact
