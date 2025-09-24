import React from 'react'
import './Navbar.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Navbar = () => {
    return (
        <div className="navbar">
            <nav className="content nav">
                <p className="logo">WOMBATT</p>
                <div className="nav-options">
                    <p>Home</p>
                    <p>About</p>
                    <p>Product</p>
                    <p>Contact</p>
                </div>
                <div className='nav-right'>
                    <div className="dark-mode-toggle ">
                        <i className="bi bi-brightness-high"></i>
                        {/* <i className="bi bi-moon"></i> */}
                    </div>
                    <button className="btn-primary">Try Demo</button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
