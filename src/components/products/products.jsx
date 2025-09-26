import React from 'react'
import './products.css'

const Products = () => {
    const products = [
        {
            icon: 'bi-clock', // Always Predictive
            title: 'Always Predictive',
            description:
                'By analysing the voice for specific fatigue elements and changes in an individual’s voice patterns, the system can identify signs of fatigue and provide early warning to the individual and the organisation’s management team. This predictive characteristic can help prevent accidents and improve worker and driver safety by allowing intervention time.',
            options: [],
        },
        {
            icon: 'bi-shield-check', // Non Intrusive
            title: 'Non Intrusive',
            description:
                'As users have agency to perform their voice samples, no camera monitoring or wearables are necessary.',
            options: [
                'Easy and fast setup for the User App.',
                'No union problems, worker just follows protocols.',
                'Voice Verification rejects wrong samples.',
                'Does not need special equipment.',
                'Requires minimal user training.',
                'Encourages changes in user lifestyles.',
            ],
        },
        {
            icon: 'bi-fingerprint', // High Accuracy
            title: 'High Accuracy',
            description:
                "WOMBATT's system includes a learning algorithm that continuously adapts to each user. With consistent use and adherence to protocol, it builds a personalized voice model for more accurate fatigue risk prediction.",
            options: [],
        },
        {
            icon: 'bi-person-badge', // Voice Verification
            title: 'Voice Verification',
            description:
                'Our system includes a built-in voice verification feature to ensure each voice sample genuinely belongs to the intended user. Distorted or noisy samples are automatically rejected.',
            options: [],
        },
        {
            icon: 'bi-phone', // Mobile and Hardware Free
            title: 'Mobile and Hardware Free',
            description:
                'The WOMBATT user interface is delivered through a mobile app compatible with Android, iOS and laptops. Ensures accessibility across all areas of the organization.',
            options: [],
        },
        {
            icon: 'bi-watch', // Smart Sleep Data
            title: 'Smart Sleep Data',
            description:
                'By integrating smartwatch data, WOMBATT provides deeper insight into your actual sleep quality—not just your sleep schedule.',
            options: [],
        },
    ]

    return (
        <section className="section-product" id="section-product">
            <div className="content product">
                <h2 className="product-title">Smart Fatigue Prediction System</h2>
                <div className="product-cards">
                    {products.map((product, i) => (
                        <div className="product-card card" key={i}>
                            <i className={`bi ${product.icon} product-icon`}></i>
                            <h5 className="product-card-title">{product.title}</h5>
                            <p className="product-card-text">{product.description}</p>

                            {product.options.length > 0 ? (
                                <ul className="product-card-list">
                                    {product.options.map((option, j) => (
                                        <li key={j}>{option}</li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Products
