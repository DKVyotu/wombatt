import React from 'react'
import './footer.css'

const Footer = () => {
    return (
        <footer className="footer-section">
            <section className="content section-footer"> 
                {/* <div className="footer-top">
                    <div className="secction-footer">
                        <h5>WOMBATT</h5>
                        <p>
                            Providing Fatigue Risk Management Solutions to companies worldwide by
                            predicting fatigue ahead of time with AI-powered voice analysis.
                        </p>
                    </div>
                    <div className="secction-footer">
                        <h6>Navigation</h6>
                        <ul>
                            <li>
                                <a href="#home">Home</a>
                            </li>
                            <li>
                                <a href="#about">About</a>
                            </li>
                            <li>
                                <a href="#services">Services</a>
                            </li>
                            <li>
                                <a href="#contact">Contact</a>
                            </li>
                        </ul>
                    </div>
                    <div className="secction-footer">
                        <h6>Services</h6>
                        <ul>
                            <li>
                                <a href="#home">Voice Analysis</a>
                            </li>
                            <li>
                                <a href="#about">Fatigue Prediction</a>
                            </li>
                            <li>
                                <a href="#services">Safety Management</a>
                            </li>
                            <li>
                                <a href="#contact">API Integration</a>
                            </li>
                        </ul>
                    </div>
                </div> */}

                <div
                    className="footer-bottom"
                    style={{
                        border: 'none',
                        marginTop: 0,
                        paddingTop: 0,
                    }}
                >
                    <p>© 2025 WOMBATT. All rights reserved.</p>
                    <div className='footer-links'>
                        <a href="https://www.wombatt.com/privacy-policy">Privacy Policy</a>
                        <a href="https://www.wombatt.com/terms-of-service">Terms of Service</a>
                    </div>
                </div>
                <p className="footer-design">
                    Rediseñado por <a href="https://dkvdev.com/">DKVdev.com</a>
                </p>
            </section>
        </footer>
    )
}

export default Footer
