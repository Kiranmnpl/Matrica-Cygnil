import React from 'react'
import './costing.css'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck } from 'lucide-react'

const Costingspage = () => {
    return (
        <div className='cost-ctnr'>
            <Navbar />


            <div className="costings-div">
                <div className="costings-link">
                    <Link to="/" > <span>Home</span> </Link>
                    <ArrowRight size={16} color='#f2f5f7' />
                    <Link to="/costings" >Costings</Link>
                </div>
                <h1>We Provide Services That <br /> Makes Your <span style={{ color: "#B6FDFF" }}>Data Safe</span></h1>
                <button className="get-quote-btn"> View Products </button>

            </div>
            <div className='costings-section'>
                <h1>Pricing</h1>
                <div className='costings-card-section'>
                    <div className='costings-card1'>
                        <h2>Basic</h2>
                        <h3>Great option for personal use
                            and family of 3 members</h3>
                        <div className='btn-ctnr'>

                            <button className='cost-start-btn1'> Get Started <ArrowRight size={16} color='#b6fdff' /> </button>
                        </div>
                        <h4> ₹ 99 <span>/month</span> </h4>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                    </div>

                    <div className='costings-card2'>
                        <h2>Professional</h2>
                        <h3>For experienced team of <strong>4</strong> to <strong>20</strong> members. Great for start-ups and small businessess</h3>

                        <div className='btn-ctnr'>
                            <button className='cost-start-btn'> Get Started <ArrowRight size={16} color='#b6fdff' /> </button>
                            <button className='cost-switch-btn'> Switch to Pro <ArrowRight size={16} color='#101010' /> </button>
                        </div>
                        <h4> ₹ 999 <span>/month</span> </h4>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                    </div>

                    <div className='costings-card3'>
                        <h2>Enterprise</h2>
                        <h3> For experienced team of <strong>20</strong> to <strong>100+</strong> members. Great for start-ups and small businesses </h3>
                        <div className='btn-ctnr'>

                            <button className='cost-start-btn'> Get Started <ArrowRight size={16} color='#b6fdff' /> </button>
                            <button className='cost-switch-btn'> Switch to Enterprise <ArrowRight size={16} color='#101010' /> </button>
                        </div>
                        <h4 className='cost-price'> ₹ 1999 <span>/month</span> </h4>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                        <p>
                            <CircleCheck className="circlecheck" />
                            <span>Service 1 with bla bla bla text with cool service</span>
                        </p>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Costingspage
