import React, { useEffect } from "react";
import "../components/componentStyles.css";

export default function Skills() {
  useEffect(() => {
    // animate progress bars when in view
    const items = document.querySelectorAll(".skill");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector("i");
          const width = bar.dataset.width;
          bar.style.width = width;
        }
      });
    }, { threshold: 0.18 });

    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="section">
      <h3 className="section-title">Technical Skills</h3>

      <div className="skills-grid">
        <div className="card fade-up">
          <h4 className="accent">Web Development</h4>
          <div className="skill-list">
            <div className="skill" aria-hidden>
              <div className="label">HTML / CSS</div>
              <div className="progress" aria-hidden><i data-width="92%" style={{width: "6%"}}></i></div>
            </div>

            <div className="skill">
              <div className="label">JavaScript</div>
              <div className="progress"><i data-width="86%" style={{width: "6%"}}></i></div>
            </div>

            <div className="skill">
              <div className="label">React JS</div>
              <div className="progress"><i data-width="80%" style={{width: "6%"}}></i></div>
            </div>

            <div className="skill">
              <div className="label">Bootstrap</div>
              <div className="progress"><i data-width="88%" style={{width: "6%"}}></i></div>
            </div>
          </div>
        </div>

        <div className="card fade-up">
          <h4 className="accent">Programming & Tools</h4>
          <p className="small-muted"><strong>Languages:</strong> C++, Java, C#, SQL</p>
          <p className="small-muted"><strong>Frameworks/Tools:</strong> Flutter, .NET, basic DSA</p>

          <div style={{marginTop:12}}>
            <span className="badge">C++</span> <span className="badge">Java</span> <span className="badge">SQL</span> <span className="badge">Flutter</span>
          </div>
        </div>
      </div>
    </section>
  );
}
