import React from 'react'
import './faq.css'

const faq = () => {
    return (
        <section className="section-faq" id="section-faq">
            <div className="content faq">
                <h2 className='faq-title'>Frequently Asked Questions</h2>
                <p className='faq-subtitle'>
                    Get answers to common questions about our voice-based fatigue prediction
                    technology.
                </p>

                <div className="faq-card-container">
                    <details className="faq-card card">
                        <summary>
                            <p >Why does it needs three recordings per day/shift?</p>
                            <i className="bi bi-chevron-compact-right"></i>
                        </summary>
                        <ul>
                            <li>
                                The algorithm needs at least three voice samples per day to create a
                                model that reflects our fatigue curve during the workday. While it
                                is normal to feel progressively more tired as the day advances, it
                                is not normal for this fatigue to exceed our normal values due to
                                sleep debt as measured against the model.
                            </li>
                            <li>
                                Then it will use the created model to learn how our fatigue is
                                reflected in the voice at different times of the day, using the
                                three minimum required recordings, at the beginning of the day, in
                                the middle and at the end of the day.
                            </li>
                            <li>
                                Once this daily model is created, the algorithm will create an
                                intelligent model using the last 200 recordings and will compare the
                                new voice sample against this model, to predict our risk level at a
                                certain time of day.
                            </li>
                            <li>
                                Not making three recordings per day will result in an imperfect
                                model and the AI will not be able to predict our risk levels
                                effectively.
                            </li>
                        </ul>
                    </details>

                    <details className="faq-card card">
                        <summary>
                            <p>What happens if I make more than 3 recordings per day/shift?</p>
                            <i className="bi bi-chevron-compact-right"></i>
                        </summary>
                        <ul>
                            <li>
                                If we make more than three recordings per day, the result will be
                                that the algorithm will be better able to determine the risk level
                                over a wider range of hours during the day. More information is
                                always better.
                            </li>
                            <li>
                                But, making consecutive recordings will not result in an improvement
                                in risk prediction, since if, let's say for the sake of compliance,
                                I make three recordings in two hours, the base model described above
                                will not be effective in predicting during the rest of the hours of
                                the day.
                            </li>
                            <li>
                                So, the recommendation to get the best result is to make at least
                                three recordings during the day, but at the beginning, middle and
                                end of the day. Any recordings in between those three will only
                                improve the model.
                            </li>
                        </ul>
                    </details>

                    <details className="faq-card card">
                        <summary>
                            <p>What happens if I make more than 3 recordings per day/shift?</p>
                            <i className="bi bi-chevron-compact-right"></i>
                        </summary>
                        <ul>
                            <li>
                                If we make more than three recordings per day, the result will be
                                that the algorithm will be better able to determine the risk level
                                over a wider range of hours during the day. More information is
                                always better.
                            </li>
                            <li>
                                But, making consecutive recordings will not result in an improvement
                                in risk prediction, since if, let's say for the sake of compliance,
                                I make three recordings in two hours, the base model described above
                                will not be effective in predicting during the rest of the hours of
                                the day.
                            </li>
                            <li>
                                So, the recommendation to get the best result is to make at least
                                three recordings during the day, but at the beginning, middle and
                                end of the day. Any recordings in between those three will only
                                improve the model.
                            </li>
                        </ul>
                    </details>

                    <details className="faq-card card">
                        <summary>
                            <p>
                                Why is the system giving me HIGH RISK results if I'm not feeling
                                sleepy?
                            </p>
                            <i className="bi bi-chevron-compact-right"></i>
                        </summary>
                        <ul>
                            <li>
                                Because the algorithm works predictively, creating data models based
                                on what it knows about us, it is common to think that it is not
                                giving a good result if we do not feel sleepy at the time of making
                                our voice recording.
                            </li>
                            <li>
                                The main objective of the system is to prevent rather than react, by
                                building prediction models based on our previous information, it can
                                prevent the RISK level of having a drowsiness or microsleep episode
                                in the next 4-5 hours, with an efficiency level of up to 90%,
                                provided it personally knows us well enough to reach those levels.
                            </li>
                            <li>
                                The level of effectiveness in prediction always depends on the user,
                                and although it will never be 100%, up to 90% efficiency can be
                                achieved if we make our recordings three times a day as explained
                                above this lines.
                            </li>
                            <li>
                                In any case, the system predicts the level of RISK, which does not
                                necessarily mean that we will fall asleep in the following hours,
                                but it allows us to work in a proactive manner to minimize the risk
                                of having an accident due to drowsiness.
                            </li>
                        </ul>
                    </details>
                    <details className="faq-card card">
                        <summary>
                            <p>What kind of information could I obtain from the system?</p>
                            <i className="bi bi-chevron-compact-right"></i>
                        </summary>
                        <ul>
                            <li>
                                The system can send different types of alerts, based on the
                                different results: <span className='red'>RED</span> , <span className='orange'>ORANGE</span> , <span className='green'>GREEN</span> , for each result for each
                                user.
                            </li>
                            <ul className="sub-li">
                                <i className="bi bi-arrow-right-short"></i>
                                <p>
                                    <strong>Direct APP result of voice analysis</strong>, returned as a result of the
                                    sample sent to the system for fatigue risk preddiction.
                                </p>
                            </ul>
                            <ul className="sub-li">
                                <i className="bi bi-arrow-right-short"></i>
                                <p><strong>Email alerts</strong>, sent to the supervisors and app-users emails.</p>
                            </ul>
                            <ul className="sub-li">
                                <i className="bi bi-arrow-right-short"></i>
                                <p>
                                    <strong>Failed voice analysis</strong>, sent to the supervisors emails for
                                    further intervention and user training.
                                </p>
                            </ul>
                            <ul className="sub-li">
                                <i className="bi bi-arrow-right-short"></i>
                                <p>
                                    <strong>In-app notifications</strong>, sent through Google's FCM service. <strong>Prior
                                    supervisor registration is required.</strong>
                                </p>
                            </ul>
                            <ul className="sub-li">
                                <i className="bi bi-arrow-right-short"></i>
                                <p>
                                    <strong>PUSH notifications to external systems</strong>, notification
                                    configuration and development of endpoints in the external
                                    system is required.
                                </p>
                            </ul>
                            <li>
                                Additionally, the system has APIs that allow retrieval of user data
                                directly from other systems.
                            </li>
                        </ul>
                    </details>
                </div>
            </div>
        </section>
    )
}

export default faq
