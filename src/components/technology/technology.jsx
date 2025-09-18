import React from 'react'
import './technology.css'
import { LuBrain } from 'react-icons/lu'
import { PiMicrophone } from 'react-icons/pi'
import { LuShield } from 'react-icons/lu'

const technology = () => {
    return (
        <section className="section-technology">
            <div className="content technology">
                <div className="technology-info">
                    <h2 className="technology-title">WOMBATT-VOZ Technology</h2>
                    <h4 className="technology-text">
                        Revolutionary voice analysis technology that transforms workplace safety by
                        predicting fatigue before it becomes a risk. No hardware required - just a
                        smartphone app.
                    </h4>
                </div>
                <div className="technology-cards-container">
                    <div className="technology-card card">
                        <div>
                            <PiMicrophone />
                        </div>
                        <h5 className="technology-card-title">Voice Analysis Technology</h5>
                        <p className="technology-card-text">
                            Advanced voice analysis algorithms analyze subtle changes in speech
                            patterns, vocal stress, and micro-expressions to detect fatigue
                            indicators up to 5 hours before they manifest as safety risks.
                        </p>
                        <ul>
                            <li>Real-time processing</li>
                            <li>Multi-language support</li>
                            <li>Background noise filtering</li>
                        </ul>
                    </div>
                    <div className="technology-card card">
                        <div>
                            <LuBrain />
                        </div>
                        <h5 className="technology-card-title">Smart Analysis Engine</h5>
                        <p className="technology-card-text">
                            Advanced voice analysis technology continuously improves from voice data
                            patterns, increasing accuracy over time and adapting to individual
                            speaker characteristics and environmental conditions.
                        </p>
                        <ul>
                            <li>90% accuracy rate</li>
                            <li>Continuous learning</li>
                            <li>Individual calibration</li>
                        </ul>
                    </div>
                    <div className="technology-card card">
                        <div>
                            <LuShield />
                        </div>
                        <h5 className="technology-card-title">Privacy & Compliance</h5>
                        <p className="technology-card-text">
                            Enterprise-grade security with full GDPR compliance, end-to-end
                            encryption, and zero storage of personal voice data. Only fatigue
                            indicators are processed and stored.
                        </p>
                        <ul>
                            <li>GDPR compliant</li>
                            <li>End-to-End encryption</li>
                            <li>No personal data storage</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default technology
