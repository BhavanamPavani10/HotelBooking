import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = ({ onLoginClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/">
          <img src="/images/logo.png" alt="RoyalX Logo" className="navbar-logo" />
        </Link>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/category">Services</Link></li>
        <li><Link to="/rooms">Rooms</Link></li>
        <li><Link to="/testimonials">Testimonials</Link></li>
        <li><Link to="/blogs">Blogs</Link></li>
      </ul>

      <div className="navbar-right">
        <button className="navbar-login-btn" onClick={onLoginClick}>Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
