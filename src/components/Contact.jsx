import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Contact</h2>

      <div className="contact-grid">
        <div className="card">
          <h4>Phone</h4>
          <p>+91 8766742282</p>
        </div>

        <div className="card">
          <h4>Email</h4>
          <p>tejasvinishelke91@gmail.com</p>
        </div>

        <div className="card">
          <h4>Location</h4>
          <p>Kolhapur, India</p>
        </div>
      </div>

      <div className="socials">
        <a href="https://www.linkedin.com/in/Tejasvini03" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://www.hackerrank.com/Tejasvini03" target="_blank" rel="noreferrer">HackerRank</a>
      </div>
    </section>
  );
}
