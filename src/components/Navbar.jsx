import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">
          <div className="brand-mark">T</div>
          <div className="brand-title">
            <h1>Tejasvini Shelke</h1>
            <p>Front-End Developer</p>
          </div>
        </div>

        {/* Hamburger */}
        <div
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Nav Links */}
        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
            <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a href="#achievements" onClick={() => setOpen(false)}>Achievements</a>
          <a href="#education" onClick={() => setOpen(false)}>Education</a>
        </div>
      </div>
    </nav>
  );
}
