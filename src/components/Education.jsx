import React from "react";

export default function Education() {
  return (
    <section id="education" className="section alt">
      <h2 className="section-title">Education</h2>

      <div className="grid">
        <div className="card">
          <h3>Bachelor of Computer Science</h3>
          <p>Sharad Institute of Technology, Yadrav</p>
          <p><strong>Expected Graduation:</strong> 2026</p>
        </div>

        <div className="card">
          <h3>HSC (Higher Secondary)</h3>
          <p>Gopal Krishna Gokhale College, Kolhapur</p>
          <p><strong>Percentage:</strong> 77.33% | <strong>Year:</strong> 2020</p>
        </div>

        <div className="card">
          <h3>SSC</h3>
          <p>Chattrapati Shahu Vidyalaya, Kolhapur</p>
          <p><strong>Percentage:</strong> 80.60%</p>
        </div>
      </div>
    </section>
  );
}
