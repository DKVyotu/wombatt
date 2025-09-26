import React from 'react'
import './contacUs.css'

const contacUs = () => {
    return (
        <section className="section-contactus" id="section-contactus">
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
                        <h4 className='contactus-info-title'>Let's Discuss Your Safety Needs</h4>
                        <p className="contactus-info-text">
                            Our fatigue management experts are ready to help you implement
                            AI-powered voice analysis technology in your workplace. Reach out to
                            discover how WOMBATT can protect your workforce.
                        </p>
                        <div className="card card-info">
                            <img className='card-img' src="/jean.png" alt="Jean Verhardt" />
                            <div>
                                <h5>Jean Verhardt</h5>
                                <p>CEO and Founder</p>
                            </div>
                        </div>
                        <div className="card card-info">
                            <div className='card-icon'>
                                <i className="bi bi-envelope"></i>
                            </div>
                            <div>
                                <h5>Email Us</h5>
                                <p>info@wombatt.net</p>
                            </div>
                        </div>
                        <div className="cardv3 demo-card">
                            <h5>Ready for a Demo?</h5>
                            <p>
                                See WOMBATT-VOZ in action with a personalized demonstration tailored
                                to your industry and safety requirements.
                            </p>
                            <a className="btn-primary" href='https://webapp2.wombattvoz.net/' target='_blank' rel="noreferrer">Schedule a Demo</a>
                        </div>
                    </div>
                    <div className="contactus-form cardv2">
                        <h4>Send Us a Message</h4>
                        <p className="contactus-info-text">
                            Fill out the form below and we'll get back to you within 24 hours.
                        </p>
                        <form action="">
                            <div>
                                <label htmlFor="fullName">Full Name*</label>
                                <input type="text" id="fullName" placeholder="Your Full Name" />
                            </div>
                            <div>
                                <label htmlFor="email">Email*</label>
                                <input type="email" id="email" placeholder="Your Email" />
                            </div>
                            <div>
                                <label htmlFor="company">Company Name</label>
                                <input type="text" id="company" placeholder="Your company name" />
                            </div>
                            <div>
                                <label htmlFor="message">Message*</label>
                                <textarea
                                    className="message-textarea"
                                    name=""
                                    id=""
                                    cols="30"
                                    rows="10"
                                    placeholder="Tell us about your safety requirements and how we can help..."
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary form-btn">
                                Send Message
                                <i className="bi bi-send"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default contacUs
