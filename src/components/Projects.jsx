import React from "react";

export default function Projects() {
  // If you have project links, replace href="#" with real URLs
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="grid">
        <article className="project">
          <h3>Web-Based Placement Portal</h3>
          <p><strong>Role:</strong> Front-End Developer</p>
          <p><strong>Technologies:</strong> HTML, CSS, JavaScript</p>
          <p>Developed a placement portal with company profiles, job postings, and analytics. (Ongoing)</p>
          <a href="#" className="link">View Project</a>
        </article>

        <article className="project">
          <h3>E-Restaurant Website</h3>
          <p><strong>Role:</strong> Front-End Developer</p>
          <p><strong>Technologies:</strong> HTML, CSS, Bootstrap</p>
          <p>Built a responsive website for online ordering and menu management.</p>
          <a href="#" className="link">View Project</a>
        </article>

        <article className="project">
          <h3>Smart QR Code Integration Projects</h3>
          <p><strong>Project List:</strong></p>
          <ul>
            <li>QR-based Student ID system for playgroup students (quick identification & secure access)</li>
            <li>QR system for tree identification (environmental information)</li>
            <li>QR system for Brother Chinese Center</li>
          </ul>
          <a href="#" className="link">View Project(s)</a>
        </article>

        <article className="project">
          <h3>RFID-Based Student Attendance System</h3>
          <p><strong>Role:</strong> Front-End Developer (Ongoing)</p>
          <p><strong>Technologies:</strong> HTML, CSS, JavaScript + NodeMCU, MySQL</p>
          <p>Developed responsive UI, integrated with database for real-time attendance tracking and NodeMCU hardware for authentication.</p>
          <a href="#" className="link">View Project</a>
        </article>
      </div>
    </section>
  );
}
