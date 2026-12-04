
import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const goToSection = (section) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${section}`;
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark stayora-navbar sticky-top">
      <div className="container">

        {/* Brand Logo */}
        <Link className="navbar-brand stayora-logo" to="/">
          STAYORA<span></span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#stayoraNavbar"
          aria-controls="stayoraNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="stayoraNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            {/* Home */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>

            {/* Explore */}
            <li className="nav-item">
              <button
                className="nav-link btn"
                onClick={() => goToSection('explore')}
              >
                Explore Hotels
              </button>
            </li>

            {/* Manage Hotels */}
            <li className="nav-item">
              <button
                className="nav-link btn"
                onClick={() => goToSection('manage')}
              >
                Manage Hotels
              </button>
            </li>

            {/* About */}
            <li className="nav-item">
              <button
                className="nav-link btn"
                onClick={() => goToSection('about')}
              >
                About Us
              </button>
            </li>

            {/* Contact */}
            <li className="nav-item">
              <button
                className="nav-link btn"
                onClick={() => goToSection('contact')}
              >
                Contact
              </button>
            </li>

            {/* Login */}
            <li className="nav-item ms-lg-2">
              <Link
                className="btn stayora-login-btn"
                to="/login"
              >
                Login
              </Link>
            </li>

            {/* Register */}
            <li className="nav-item">
              <Link
                className="btn stayora-register-btn"
                to="/register"
              >
                Register
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
