import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [chatOpen, setChatOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Main Footer */}
      <footer className="footer">
        {/* Brand Name Hero */}
        <div className="footer__brand-hero">
          <div className="container">
            <div className="brand-hero-text display-title">
              KING ICE CREAM
            </div>
          </div>
        </div>

        <div className="footer__main">
          <div className="container">
            <div className="footer__grid">
              {/* Brand Column */}
              <div className="footer__col footer__col--brand">
                <div className="footer-logo">
                  <span className="footer-crown">♛</span>
                  <div>
                    <div className="footer-logo-name">King Ice Cream</div>
                    <div className="footer-logo-tagline">Est. October 2024</div>
                  </div>
                </div>
                <p className="footer-about">
                  Produced by Vijaykant Dairy &amp; Food Products Ltd., Belgaum. 120+ flavours of pure milk ice cream &mdash; zero palm oil, always.
                </p>
                {/* Payment Icons */}
                <div className="payment-icons">
                  <span className="payment-label">Secure Payments</span>
                  <div className="payment-badges">
                    {['VISA', 'MC', 'UPI', 'GPay', 'PayTM'].map(p => (
                      <span key={p} className="payment-badge">{p}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="footer__col">
                <h4 className="footer-col-title">Navigate</h4>
                <ul className="footer-links">
                  {[
                    { label: 'Home', id: 'hero' },
                    { label: 'Our Flavours', id: 'story' },
                    { label: 'Shop Now', id: 'products' },
                    { label: 'About Us', id: 'about' },
                  ].map(item => (
                    <li key={item.id}>
                      <button className="footer-link" onClick={() => scrollTo(item.id)}>
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__col">
                <h4 className="footer-col-title">Flavours</h4>
                <ul className="footer-links">
                  {['Rajbhog', 'Alphonso Mango', 'Tender Coconut', 'Chocolate Hazelnut', 'Tiramisu King', 'Rabadi Kulfi', 'Spanish Delight'].map(f => (
                    <li key={f}>
                      <button className="footer-link" onClick={() => scrollTo('products')}>
                        {f}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__col">
                <h4 className="footer-col-title">Connect</h4>
                <ul className="footer-links">
                  <li><a href="mailto:royal@kingicecream.in" className="footer-link">royal@kingicecream.in</a></li>
                  <li><a href="tel:+911800546443" className="footer-link">+91 1800-KING-ICE</a></li>
                  <li><span className="footer-link" style={{cursor:'default'}}>📍 Tilakwadi, Belgaum, Karnataka</span></li>
                  <li><a href="https://instagram.com" className="footer-link" target="_blank" rel="noreferrer">Instagram</a></li>
                  <li><a href="https://www.swiggy.com" className="footer-link" target="_blank" rel="noreferrer">Order on Swiggy</a></li>
                  <li><a href="https://www.zomato.com" className="footer-link" target="_blank" rel="noreferrer">Order on Zomato</a></li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer__bottom">
              <p className="footer-copy">
                © 2024 King Ice Cream. All rights reserved. Made with 🍨 in India.
              </p>
              <div className="footer-legal">
                <a href="#" className="footer-link-sm">Privacy Policy</a>
                <span>·</span>
                <a href="#" className="footer-link-sm">Terms</a>
                <span>·</span>
                <a href="#" className="footer-link-sm">Refunds</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Button */}
      <button
        className={`chat-btn ${chatOpen ? 'chat-btn--open' : ''}`}
        onClick={() => setChatOpen(!chatOpen)}
        aria-label="Open chat"
      >
        {chatOpen ? '✕' : '💬'}
      </button>

      {chatOpen && (
        <div className="chat-popup glass-card">
          <div className="chat-header">
            <span>👑</span>
            <div>
              <div className="chat-title">King Ice Cream Support</div>
              <div className="chat-status">● Online now</div>
            </div>
          </div>
          <div className="chat-body">
            <div className="chat-bubble">
              Hi! 🍨 Welcome to King Ice Cream. How can I help you today?
            </div>
          </div>
          <div className="chat-actions">
            <button className="chat-option" onClick={() => scrollTo('products')}>Browse Flavours</button>
            <button className="chat-option" onClick={() => scrollTo('about')}>About Us</button>
            <button className="chat-option">Track Order</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
