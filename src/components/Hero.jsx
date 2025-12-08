import React, { useEffect } from "react";
import "../components/componentStyles.css";
import photo from "../assets/your-photo.jpg"; // replace if needed
import resume from "../assets/resume.pdf"; // <-- ADD your resume file to assets folder

export default function Hero() {
  useEffect(() => {
    const el = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.18 }
    );
    el.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="hero-card fade-up">
        <p className="eyebrow">Hello, I'm</p>

        <h2 className="hero-title">
          <span className="accent">Tejasvini Shelke</span>
        </h2>

        <p className="hero-desc">
          Final-year Computer Science & Engineering student. Front-End Developer specializing in React, responsive UI, and accessible design.
        </p>

        {/* Contact Info */}
        <div className="info-row">
          <div>📞 <strong>+91 8766742282</strong></div>
          <div>✉️ <strong>tejasvinishelke91@gmail.com</strong></div>
          <div>📍 <strong>Kolhapur, India</strong></div>
        </div>

        {/* Buttons */}
        <div className="actions">
          <a className="btn btn-primary" href="#projects">View Projects</a>

          {/* DOWNLOAD RESUME */}
          <a
            className="btn btn-ghost"
            href={resume}
            download="Tejasvini-Shelke-Resume.pdf" // Forces download
          >
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="small-muted">
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/tejasvini-shelke-40877b26a/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <strong>Tejasvini03</strong>
          </a>
          &nbsp; | &nbsp;
          HackerRank:{" "}
          <a
            href="https://www.hackerrank.com/profile/tejasvinishelke1"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <strong>Tejasvini03</strong>
          </a>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="photo-frame fade-up">
        <img src={photo} alt="Profile" className="profile" />
      </div>
    </section>
  );
}
