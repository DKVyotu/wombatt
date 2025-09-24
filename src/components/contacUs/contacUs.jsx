import React from 'react'
import './contacUs.css'

const contacUs = () => {
    return (
        <section className="section-contactus">
            <div className="content contactus">
                <h2 className="contactus-title">Contact Us</h2>
                <p className="contactus-subtitle">
                    We're here to support you with our extensive experience in fatigue and our
                    cutting edge fatigue prediction technology. Feel free to reach out to us with
                    your questions regarding fatigue risk management training and we'll get back to
                    you!
                </p>
                <div className="contactus-container">
                    <div className="contactus-info">
                        <h4>Let's Discuss Your Safety Needs</h4>
                        <p className="contactus-info-text">
                            Our fatigue management experts are ready to help you implement
                            AI-powered voice analysis technology in your workplace. Reach out to
                            discover how WOMBATT can protect your workforce.
                        </p>
                        <div className="card">
                            <h5>Email:</h5>
                            <p>info@wombatt.com</p>
                        </div>
                        <div className="card">
                            <h5>Phone:</h5>
                            <p>(123) 456-7890</p>
                        </div>
                        <div className="card">
                            <h5>Address:</h5>
                            <p>123 Wombatt St, Suite 100, Fatigue City, FC 12345</p>
                        </div>
                        <div>
                            <h5>Ready for a Demo?</h5>
                            <p>
                                See WOMBATT-VOZ in action with a personalized demonstration tailored
                                to your industry and safety requirements.
                            </p>
                            <button className="btn-primary">Schedule a Demo</button>
                        </div>
                    </div>
                    <div className="contactus-form card">
                        <h4>Send Us a Message</h4>
                        <p className="contactus-info-text">
                            Fill out the form below and we'll get back to you within 24 hours.
                        </p>
                        <form action="">
                            <div>
                                <div>
                                    <label htmlFor="fullName">Full Name*</label>
                                    <input type="text" id="fullName" placeholder="Your Full Name" />
                                </div>
                                <div>
                                    <label htmlFor="email">Email*</label>
                                    <input type="email" id="email" placeholder="Your Email" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="company">Company Name</label>
                                <input type="text" id="company" placeholder="Your Company Name" />
                            </div>
							<div>
								<label htmlFor="message">Message*</label>
                            <textarea
                                name=""
                                id=""
                                cols="30"
                                rows="10"
                                placeholder="Message"
                            ></textarea>
							</div>
                            <button type="submit" className="btn-primary ">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default contacUs
