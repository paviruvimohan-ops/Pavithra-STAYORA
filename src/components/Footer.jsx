
import React from 'react';

function Footer() {
  return (
    <footer className="stayora-footer">
      <div className="container py-5">
        <div className="row g-4">

          {/* Brand Section */}
          <div className="col-lg-4 col-md-6">
            <h2 className="footer-logo">
              STAYORA<span></span>
            </h2>

            <p className="footer-description">
              Your journey, our comfort.
              Discover beautiful hotels and enjoy
              unforgettable stays with STAYORA.
            </p>

            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#explore">Explore Hotels</a></li>
              <li><a href="#manage">Manage Hotels</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-lg-2 col-md-6">
            <h5>Account</h5>
            <ul className="footer-links">
              <li><a href="#login">Login</a></li>
              <li><a href="#register">Register</a></li>
              <li><a href="#explore">Book a Hotel</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <h5>Contact Us</h5>
            <p>📍 Tamil Nadu, India</p>
            <p>✉ support@stayora.com</p>
            <p>☎ +91 98765 43210</p>

            <p className="footer-note">
              We are here to make your journey special.
            </p>
          </div>

        </div>

        <hr className="footer-line" />

        <div className="footer-bottom">
          <p>© 2026 STAYORA. All Rights Reserved.</p>
          <p>Designed with care for your perfect stay.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
