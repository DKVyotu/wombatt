import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import Why from './components/why/why.jsx'
import Technology from './components/technology/technology.jsx'
import AboutUs from './components/aboutUs/aboutUs.jsx'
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
            <Footer />
        </>
    )
}

export default App
