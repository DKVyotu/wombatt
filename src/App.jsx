import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import Why from './components/why/why.jsx'
import Technology from './components/technology/technology.jsx'
import Footer from './components/Footer/Footer.jsx'

import './App.css'

function App() {
    return (
        <>
            <Navbar />
            <Home />
            <Why />
            <Technology />
            <Footer />
        </>
    )
}

export default App
