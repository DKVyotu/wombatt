import { useState, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import Why from './components/why/why.jsx'
import Technology from './components/technology/technology.jsx'
import AboutUs from './components/aboutUs/aboutUs.jsx'
import ProfDawson from './components/profDawson/profDawson.jsx'
import Products from './components/products/products.jsx'
import Testimonial from './components/testimonial/testimonial.jsx'
import FAQ from './components/faq/faq.jsx'
import ContactUs from './components/contacUs/contacUs.jsx'
import Footer from './components/Footer/Footer.jsx'

import './App.css'

function App() {
    const [darkMode, setDarkMode] = useState(true)

    const toggleDarkMode = () => setDarkMode(!darkMode)
    useEffect(() => {
        document.body.className = darkMode ? 'dark-mode' : 'light-mode'
    }, [darkMode])
    return (
        <>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <Home />
            <Why />
            <Technology />
            <AboutUs />
            <ProfDawson />
            <Products />
            <Testimonial />
            <FAQ />
            <ContactUs />
            <Footer />
        </>
    )
}

export default App
