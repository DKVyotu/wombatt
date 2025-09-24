import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import Why from './components/why/why.jsx'
import Technology from './components/technology/technology.jsx'
import AboutUs from './components/aboutUs/aboutUs.jsx'
import ProfDawson from './components/profDawson/profDawson.jsx'
import Testimonial from './components/testimonial/testimonial.jsx'
import FAQ from './components/faq/faq.jsx'
import ContactUs from './components/contacUs/contacUs.jsx'
import Footer from './components/Footer/Footer.jsx'

import './App.css'

function App() {
    return (
        <>
            <Navbar />
            <Home />
            <Why />
            <Technology />
            <AboutUs />
            <ProfDawson />
            <Testimonial />
            <FAQ />
            <ContactUs />
            <Footer />
        </>
    )
}

export default App
