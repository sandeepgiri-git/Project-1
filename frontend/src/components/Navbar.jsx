import React from 'react'
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="text-blue-700">🏠</span>
          <span>Real Trust</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#notavg">Services</a>
          <a href="#about">About Us</a>
          <a href="#ourprojects">Our Projects</a>
          <a href="#happyclient">Testimonials</a>

        </nav>
        <div className="flex flex-row gap-2">
          <button onClick={() => navigate('/admin')} className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md text-sm">
            Admin
          </button>
        </div>
      </header>
    </>
  )
}

export default Navbar
