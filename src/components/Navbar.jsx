import React, { useState } from 'react';

export default function Navbar() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  const closeMenu = () => {
    setIsActive(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full shadow bg-black text-white z-20">
      <div className="flex justify-between items-center px-4 sm:px-8 lg:px-12 xl:px-16 py-6 w-full">
        <h1 className="text-5xl font-bold flex items-center">
          <i className="fas fa-dumbbell text-primary mr-3"></i>
          Calisthenics
        </h1>
        
        <ul className={`nav-menu hidden md:flex gap-8`}>
          <li><a href="#hero" className="hover:text-primary">Home</a></li>
          <li><a href="#about" className="hover:text-primary">About</a></li>
          <li><a href="#classes" className="hover:text-primary">Classes</a></li>
          <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
          <li><a href="#trainers" className="hover:text-primary">Trainers</a></li>
          <li><a href="#gallery" className="hover:text-primary">Gallery</a></li>
          <li><a href="#testimonials" className="hover:text-primary">Testimonials</a></li>
          <li><a href="#blog" className="hover:text-primary">Blog</a></li>
          <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
          <li><a href="#contact" className="hover:text-primary">Contact</a></li>
        </ul>

        <div className={`hamburger ${isActive ? 'active' : ''} md:hidden`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {isActive && (
          <ul className="nav-menu active md:hidden flex flex-col gap-4 absolute top-16 left-0 right-0 bg-black p-4">
            <li><a href="#hero" onClick={closeMenu} className="hover:text-primary">Home</a></li>
            <li><a href="#about" onClick={closeMenu} className="hover:text-primary">About</a></li>
            <li><a href="#classes" onClick={closeMenu} className="hover:text-primary">Classes</a></li>
            <li><a href="#pricing" onClick={closeMenu} className="hover:text-primary">Pricing</a></li>
            <li><a href="#trainers" onClick={closeMenu} className="hover:text-primary">Trainers</a></li>
            <li><a href="#gallery" onClick={closeMenu} className="hover:text-primary">Gallery</a></li>
            <li><a href="#testimonials" onClick={closeMenu} className="hover:text-primary">Testimonials</a></li>
            <li><a href="#blog" onClick={closeMenu} className="hover:text-primary">Blog</a></li>
            <li><a href="#faq" onClick={closeMenu} className="hover:text-primary">FAQ</a></li>
            <li><a href="#contact" onClick={closeMenu} className="hover:text-primary">Contact</a></li>
          </ul>
        )}
      </div>
    </nav>
  );
}
