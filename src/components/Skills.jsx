import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skill-grid">
        <div className="skill-card">
          <h4>Web Development</h4>
          <p>HTML, CSS, Bootstrap, JavaScript</p>
        </div>

        <div className="skill-card">
          <h4>Programming</h4>
          <p>C++ (Basic), SQL</p>
        </div>

        <div className="skill-card">
          <h4>Tools</h4>
          <p>Git, VSCode, Chrome DevTools</p>
        </div>

        <div className="skill-card">
          <h4>Other</h4>
          <p>Data Structures (Basic)</p>
        </div>
      </div>
    </section>
  );
}
