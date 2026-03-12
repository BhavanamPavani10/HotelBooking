import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p>Address: 360 Street, Mumbai, India</p>
        <p>Email: cx@gmail.com</p>
        <p>Phone: 9986534210</p>
      </div>
      <div className="footer-icons">
        <FaFacebookF />
        <FaTwitter />
        <FaInstagram />
        <FaLinkedinIn />
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RoyalX. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
