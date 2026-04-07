import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <h3 className="footer-title">Connect with me</h3>
        <div className="social-icons">
          <a
            href="https://www.linkedin.com/in/dipakshi-ojha-5b604a22a/  "
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon linkedin"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/Dipakshi07"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon github"
          >
            <FaGithub />
          </a>
        </div>
        <p className="footer-copy">© 2026 Dipakshi Ojha. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
