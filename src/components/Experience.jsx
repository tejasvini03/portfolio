import React from "react";
import "../components/componentStyles.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h3 className="section-title">Experience</h3>

      <div className="exp-grid">

        {/* Platominds Experience */}
        <div className="card exp-card fade-up">
          <h4 className="accent">Platominds Services Software Company</h4>
          <p className="small-muted">
            <strong>Software Development Intern</strong> | Kolhapur, Maharashtra
          </p>
          <p className="small-muted"><strong>June 2024 – July 2024</strong></p>

          <ul>
            <li>Contributed to development of a Flutter app using Dart & Firebase.</li>
            <li>Worked with widgets, navigation and state management to improve functionality.</li>
          </ul>

          {/* Link Section */}
          <a
            href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7300361234288152577/" 
            target="_blank"
            rel="noopener noreferrer"
            className="exp-link"
          >
            🔗 Check
          </a>
        </div>

        {/* Wolfox Experience */}
        <div className="card exp-card fade-up">
          <h4 className="accent">Wolfox Services Software Company</h4>
          <p className="small-muted">
            <strong>Front-End Developer Intern</strong> | Kolhapur, Maharashtra
          </p>
          <p className="small-muted"><strong>August 2022</strong></p>

          <ul>
            <li>Built responsive web applications using HTML, CSS & JavaScript.</li>
            <li>Enhanced UI design and ensured cross-browser compatibility.</li>
          </ul>

          {/* Link Section */}
          <a
            href="https://www.linkedin.com/feed/update/urn:li:activity:7299827596748283905/"
            target="_blank"
            rel="noopener noreferrer"
            className="exp-link"
          >
            🔗 Check
          </a>
        </div>

      </div>
    </section>
  );
}
