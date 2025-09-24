import { useState } from 'react'
import './Navbar.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Navbar = ({ darkMode, setDarkMode }) => {
    const [open, setOpen] = useState(false)

    const toggleDarkMode = () => setDarkMode(!darkMode);

    return (
        <div className="navbar">
            <nav className="content nav">
                <p className="logo">WOMBATT</p>
                <div className="nav-options">
                    <a>Home</a>
                    <a>About</a>
                    <a>Product</a>
                    <a>Contact</a>
                </div>
                <div className="nav-right">
                    <div className="dark-mode-toggle" onClick={toggleDarkMode}>
                        <i className={darkMode ? 'bi bi-brightness-high' : 'bi bi-moon'}></i>
                    </div>
                    <button className="btn-primary">Try Demo</button>
                </div>
                <div className="nav-hamburger" onClick={() => setOpen(!open)}>
                    <i className="bi bi-list"></i>
                </div>
                {open && <div className="nav-overlay" onClick={() => setOpen(false)}></div>}
                <div className={`nav-drawer ${open ? 'open' : ''}`}>
                    <div className="nav-drawer-content">
                        <a onClick={() => setOpen(false)}>Home</a>
                        <a onClick={() => setOpen(false)}>About</a>
                        <a onClick={() => setOpen(false)}>Product</a>
                        <a onClick={() => setOpen(false)}>Contact</a>
                        <button onClick={() => setOpen(false)} className="btn-primary">
                            Try Demo
                        </button>
                    </div>
                    <div className="dark-mode-toggle drawer-toggle" onClick={toggleDarkMode}>
                        <i className={darkMode ? 'bi bi-brightness-high' : 'bi bi-moon'}></i>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
