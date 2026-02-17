'use client';
import React, { useState, useEffect } from 'react';
import '../components/Navbar.css';

interface NavLink {
  label: string;
  href: string;
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'Sponsorship & Business', href: '/services' },
    { label: 'Contact', href: '/#contact' },
  ];

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <div className="logo-shape logo-shape-1"></div>
          <div className="logo-shape logo-shape-2"></div>
          <div className="logo-shape logo-shape-3"></div>
        </a>

        <div
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link: NavLink) => (
            <li key={link.label}>
              <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="/#contact" className="cta-button">Book Consultation</a>
      </div>
    </nav>
  );
};

export default Navbar;
