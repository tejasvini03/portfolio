import React from "react";
import "../components/componentStyles.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <h3 className="section-title">Education</h3>

      <div className="timeline">
        <div className="card fade-up">
          <h4>Bachelor of Computer Science</h4>
          <p className="small-muted">Sharad Institute of Technology, Yadrav | Expected Graduation: 2026</p>
        </div>

        <div className="card fade-up">
          <h4>Secondary Education (HSC)</h4>
          <p className="small-muted">Gopal Krishna Gokhale College, Kolhapur | Percentage: 77.33% | Year: 2020</p>
        </div>

        <div className="card fade-up">
          <h4>Primary Education (SSC)</h4>
          <p className="small-muted">Chattrapati Shahu Vidyalaya, Kolhapur | Percentage: 80.60%</p>
        </div>
      </div>
    </section>
  );
}
