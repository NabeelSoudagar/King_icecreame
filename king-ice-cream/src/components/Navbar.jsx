import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <div className="navbar__logo" onClick={() => scrollTo('hero')}>
          <span className="logo-crown">♛</span>
          <div className="logo-text">
            <span className="logo-king">King</span>
            <span className="logo-icecream">Ice Cream</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          {[
            { label: 'Home', id: 'hero' },
            { label: 'Flavours', id: 'story' },
            { label: 'Shop', id: 'products' },
            { label: 'About', id: 'about' },
          ].map((item) => (
            <li key={item.id}>
              <button className="nav-link" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="navbar__cta" onClick={() => scrollTo('products')}>
          <span>Order Now</span>
          <span className="cta-icon">🍨</span>
        </button>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {[
          { label: 'Home', id: 'hero' },
          { label: 'Flavours', id: 'story' },
          { label: 'Shop', id: 'products' },
          { label: 'About', id: 'about' },
        ].map((item) => (
          <button key={item.id} className="mobile-link" onClick={() => scrollTo(item.id)}>
            {item.label}
          </button>
        ))}
        <button className="btn-primary mobile-cta" onClick={() => scrollTo('products')}>
          Order Now 🍨
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
