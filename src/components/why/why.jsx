import React from 'react'
import './why.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const why = () => {
    return (
        <section className="section-why" id="section-why">
            <div className="content why">
                <div className="why-info">
                    <h2 className="why-title">Why WOMBATT-VOZ?</h2>
                    <h4 className="why-text">
                        The system uses advanced voice analysis technology to predict fatigue up to
                        five hours in advance. By monitoring subtle changes in speech patterns, the
                        system detects early signs of fatigue and provides timely alerts to both the
                        individual and management. This predictive capability enables proactive
                        intervention helping to prevent accidents and enhance safety, helping
                        organizations to create safer, more productive work environments by
                        addressing fatigue before it becomes a risk.
                    </h4>
                </div>
                <div className="why-cards-container">
                    <div className="why-card card">
                        <div>
                            <i className="bi bi-clock color-azul"></i>
                        </div>
                        <h5 className="why-card-title">Predictive</h5>
                        <p className="why-card-text">
                            Knowing from experience that Prevention Reaction, our system allows you
                            to manage fatigue before it becomes a risk.
                        </p>
                    </div>
                    <div className="why-card card">
                        <div>
                            <i className="bi bi-phone color-verde"></i>
                        </div>
                        <h5 className="why-card-title">No Hardware</h5>
                        <p className="why-card-text">
                            It's an APP for the users, and can be easily installed on any mobile
                            device. No hardware installation/maintenance needed.
                        </p>
                    </div>
                    <div className="why-card card">
                        <div>
                            <i className="bi bi-bullseye  color-amarillo"></i>
                        </div>
                        <h5 className="why-card-title">High Accuracy</h5>
                        <p className="why-card-text">
                            Uses advanced voice-based technology to predict fatigue with up to 90%
                            accuracy with constant use.
                        </p>
                    </div>
                </div>
                <div className="why-learn-more">
                    <p>Ready to enhance your workplace safety?</p>
                    <div className="why-space"></div>
                    <a
                        onClick={() =>
                            document
                                .getElementById('section-product')
                                .scrollIntoView({ behavior: 'smooth' })
                        }
                    >
                        {' '}
                        Learn More →
                    </a>
                </div>
            </div>
        </section>
    )
}

export default why
