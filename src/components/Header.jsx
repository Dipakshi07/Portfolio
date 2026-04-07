import React, { useState } from "react";
import "./Header.css";

const Header = ({ onSectionChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (section) => {
    onSectionChange(section);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo" onClick={() => handleClick("home")}>
        Dipakshi Ojha
      </div>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <span onClick={() => handleClick("about")}>About</span>
        <span onClick={() => handleClick("projects")}>Projects</span>
        <span onClick={() => handleClick("education")}>Education</span>
        <span onClick={() => handleClick("experience")}>Experience</span>
        <span onClick={() => handleClick("contact")}>Contact</span>
      </nav>
    </header>
  );
};

export default Header;
