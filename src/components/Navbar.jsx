import React, { useState, useEffect } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const ctaRef = useMagnetic();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#" className="logo">
          PixelMint<span className="logo-dot"></span>
        </a>
        
        <nav className={`nav-menu ${isOpen ? 'active' : ''}`} id="nav-menu">
          <a href="#services" className="nav-link" onClick={closeMenu}>Services</a>
          <a href="#why-us" className="nav-link" onClick={closeMenu}>Capabilities</a>
          <a href="#work" className="nav-link" onClick={closeMenu}>Work</a>
          <a href="#process" className="nav-link" onClick={closeMenu}>Our Process</a>
          <a href="#ai-innovation" class="nav-link" onClick={closeMenu}>AI Studio</a>
          <a href="#insights" className="nav-link" onClick={closeMenu}>Insights</a>
          <button ref={ctaRef} className="nav-cta magnetic" onClick={() => { closeMenu(); window.location.href='#contact'; }}>Start Project</button>
        </nav>

        <div 
          className="menu-toggle" 
          id="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
          <span style={{ opacity: isOpen ? '0' : '1' }}></span>
          <span style={{ transform: isOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></span>
        </div>
      </div>
    </header>
  );
}
