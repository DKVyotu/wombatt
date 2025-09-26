import { useState } from 'react'
import './Navbar.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Navbar = ({ darkMode, setDarkMode }) => {
    const [open, setOpen] = useState(false)

    const toggleDarkMode = () => setDarkMode(!darkMode)

    return (
        <div className="navbar">
            <nav className="content nav">
                <a className="logo"  onClick={() => document.getElementById('section-home').scrollIntoView({ behavior: 'smooth' })}>WOMBATT</a>
                <div className="nav-options">
                    <a onClick={() => document.getElementById('section-home').scrollIntoView({ behavior: 'smooth' })}>Home</a>
                    <a onClick={() => document.getElementById('section-aboutUs').scrollIntoView({ behavior: 'smooth' })}>About</a>
                    <a onClick={() => document.getElementById('section-product').scrollIntoView({ behavior: 'smooth' })}>Product</a>
                    <a onClick={() => document.getElementById('section-faq').scrollIntoView({ behavior: 'smooth' })}>FAQs</a>
                    <a onClick={() => document.getElementById('section-contactus').scrollIntoView({ behavior: 'smooth' })}>Contact</a>
                </div>
                <div className="nav-right">
                    <div className="dark-mode-toggle" onClick={toggleDarkMode}>
                        <i className={darkMode ? 'bi bi-brightness-high' : 'bi bi-moon'}></i>
                    </div>
                    <a className="btn-primary nav-btn" href='https://webapp2.wombattvoz.net/' target='_blank' rel="noreferrer">Try Demo</a>
                    <div className="nav-hamburger" onClick={() => setOpen(!open)}>
                        <i className="bi bi-list"></i>
                    </div>
                </div>

                {open && <div className="nav-overlay" onClick={() => setOpen(false)}></div>}
                <div className={`nav-drawer ${open ? 'open' : ''}`}>
                    <a onClick={() => { setOpen(false); document.getElementById('section-home').scrollIntoView({ behavior: 'smooth' }); }}>Home</a>
                    <a onClick={() => { setOpen(false); document.getElementById('section-aboutUs').scrollIntoView({ behavior: 'smooth' }); }}>About</a>
                    <a onClick={() => { setOpen(false); document.getElementById('section-product').scrollIntoView({ behavior: 'smooth' }); }}>Product</a>
                    <a onClick={() => { setOpen(false); document.getElementById('section-faq').scrollIntoView({ behavior: 'smooth' }); }}>FAQs</a>
                    <a onClick={() => { setOpen(false); document.getElementById('section-contactus').scrollIntoView({ behavior: 'smooth' }); }}>Contact</a>
                    <a onClick={() => setOpen(false)} className="btn-secondary btn-ham" href='https://dashboard.wombattvoz.net' target='_blank' rel="noreferrer">Dashboard</a>
                    <a onClick={() => setOpen(false)} className="btn-primary btn-ham" href='https://webapp2.wombattvoz.net/' target='_blank' rel="noreferrer">
                        Try Demo
                    </a>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
