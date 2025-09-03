import React, { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [isResponsive, setIsResponsive] = useState(false);

  // Toggle the navbar between open and close
  const toggleNavbar = () => {
    setIsResponsive(!isResponsive);
  };

  return (
    <div>
      <div className={isResponsive ? "topnav responsive" : "topnav"}>
        <a className="active" href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#experience">Work Experience</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        {/* Menu icon (Hamburger or Close icon) */}
        <a className="menu-icon" onClick={toggleNavbar}>
          {isResponsive ? '×' : '☰'} {/* Toggle between hamburger and close icon */}
        </a>
      </div>
    </div>
  );
}

export default Navbar;
