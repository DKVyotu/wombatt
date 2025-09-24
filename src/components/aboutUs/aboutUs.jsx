import React from 'react'
import './aboutUs.css'

const aboutUs = () => {
    return (
        <section className="section-aboutUs">
            <div className="content aboutUs ">
                <div className="aboutUs-info">
                    <h2 className='aboutUs-title'>About Us</h2>
                    <p className='aboutUs-text'>
                        Founded in Adelaide, Australia in 2000, WOMBATT Fatigue Management
                        originated as a spinout from the University of South Australia's Institute
                        for Telecommunications Research.
                    </p>
                </div>
                <div className="aboutUs-content">
                    <div className="aboutUs-card cardv2">
                        <div className="aboutUs-header">
                            <div className="icon-location">
                                <i className="bi bi-geo-alt"></i>
                            </div>
                            <div>
                                <h6>Our Origin</h6>
                                <p>Adelaide, Australia • Est. 2000</p>
                            </div>
                        </div>
                        <div className="aboutUs-text">
                            <p>
                                We introduced a breakthrough satellite communications technology
                                that connected mining haul trucks in remote locations to central
                                control centres.
                            </p>
                            <p>
                                In 2009, WOMBATT joined the European Space Agency's Business
                                Incubation Centre to develop our patented EMDP technology, enabling
                                "real-time" remote monitoring of driver fatigue. Our first
                                deployment was with STRACON Ltd at the El Brocal mine in Perú.
                            </p>
                            <p>
                                In 2014, ESA engaged WOMBATT to help develop a voice-based fatigue
                                prediction system for astronauts on long-duration space missions.
                                This led to a prime contract under ESA's ARTES 20 programme, with
                                the technology successfully passing Factory Acceptance Testing in
                                2020.
                            </p>
                            <p>
                                Today, WOMBATT provides advanced fatigue management solutions for
                                industries including mining, transport, aviation, steel and civil
                                engineering—driven by continued innovation and support from ESA.
                            </p>
                        </div>
                    </div>
                    <div className="aboutUs-stats">
                        <div className="aboutUs-first">
                            <div>
                                <i className="bi bi-calendar4"></i>
                            </div>
                            <h6>Company Timeline</h6>
                        </div>
                        <div className="aboutUs-secondary"> 
                            <div className="aboutUs-stat card">
                                <div className="aboutUs-year">2000</div>
                                <p>
                                    Founded in Adelaide, Australia as University of South Australia
                                    spinout
                                </p>
                            </div>
                            <div className='aboutUs-arrow'> </div>
                        </div>
                        <div className="aboutUs-secondary"> 
                            <div className="aboutUs-stat card">
                                <div className="aboutUs-year">2009</div>
                                <p>Joined European Space Agency's Business Incubation Centre</p>
                            </div>
                            <div className='aboutUs-arrow'> </div>
                        </div>
                        <div className="aboutUs-secondary"> 
                            <div className="aboutUs-stat card">
                                <div className="aboutUs-year">2015</div>
                                <p>Developed patented EMDP technology for remote monitoring</p>
                            </div>
                            <div className='aboutUs-arrow'> </div>
                        </div>
                        <div className="aboutUs-secondary"> 
                            <div className="aboutUs-stat card">
                                <div className="aboutUs-year">2023</div>
                                <p>
                                    Launched advanced voice analysis system for fatigue prediction
                                </p>
                            </div>
                            <i class="bi bi-caret-down-fill"></i>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default aboutUs
