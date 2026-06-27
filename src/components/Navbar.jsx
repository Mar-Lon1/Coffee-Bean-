import React from 'react'
import Logo from "../assets/Bean.png"
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <nav className='flex justify-between items-center absolute top-0 z-10 text-white px-8 py-4 w-full left-0'>
                {/* Logo */}
                <div>
                    <img src={Logo} alt="" />
                </div>

                {/* Navigation links */}
                <div className='flex gap-8'>
                    <Link to="/">Home</Link>
                    <Link to="/menu">Menu</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact Us</Link>
                </div>
                {/* auth buttons */}
                <div className='space-x-4'>
                    <button>Login</button>
                    <button className='bg-[#F9C06A] rounded-full p-4 text-black'> Sign up</button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar