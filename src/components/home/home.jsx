import React from 'react'
import './Home.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Home = () => {
    return (
        <section className="section-home">
            <div className='content cn2'>
                <div className="home">
                    <div className="home-text-info">
                        <p className="home-text-top">🚀 Smart Fatigue Prediction System</p>
                        <h1 className="home-text-primary">
                            Predicting Fatigue with <br /> Advanced Voice Analysis
                        </h1    >
                        <p className="home-text-secondary">
                            Providing Fatigue Risk Management Solutions to companies worldwide by
                            predicting fatigue ahead of time
                        </p>
                        <div className="home-buttons">
                            <button className="btn-primary">
                                Get Started <i className="bi bi-arrow-right-short"></i>
                            </button>
                            <button className="btn-secondary">
                                <i className="bi bi-play"></i> Watch Demo
                            </button>
                        </div>
                        <div className="home-stats">
                            <div>
                                <p className="home-text-number">90%</p>
                                <p className="home-text-help">Accuracy with constant use</p>
                            </div>
                            <div>
                                <p className="home-text-number">5hrs</p>
                                <p className="home-text-help">Advance Prediction</p>
                            </div>
                            <div>
                                <p className="home-text-number">No</p>
                                <p className="home-text-help">Hardware Needed</p>
                            </div>
                        </div>
                    </div>

                    <img
                        className="img-home"
                        src="/public/hero-image3.png"
                        alt="Hombre trabajando"
                    />
                </div>
                <div className="scroll-down"><i className="bi bi-arrow-down"></i></div>
            </div>
        </section>
    )
}

export default Home
