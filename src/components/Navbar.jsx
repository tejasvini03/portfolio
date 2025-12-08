import React from "react";
import "../components/componentStyles.css";

export default function Navbar() {
  return (
    <header className="nav" role="banner">
      <div className="nav-inner">
        <div className="brand" aria-label="brand">
          <div className="brand-mark">TS</div>
          <div className="brand-title">
            <h1>Tejasvini Shelke</h1>
            <p>Front-End Developer</p>
          </div>
        </div>

        <nav className="nav-links" role="navigation" aria-label="main">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
