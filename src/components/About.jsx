import React, { useEffect } from "react";
import "../components/componentStyles.css";

export default function About() {
  useEffect(() => {
    const node = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    }, { threshold: 0.15 });
    node.forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <h3 className="section-title">Profile Summary</h3>
      <div className="about-grid">
        <div className="card fade-up">
          <p>
            Enthusiastic and detail-oriented Final-year Computer Science and Engineering student with a CGPA of <strong>8.75</strong>.
            Specializing in front-end web development, with expertise in <strong>HTML, CSS, JavaScript</strong>, and frameworks like <strong>Bootstrap</strong>.
            Passionate about creating responsive and user-friendly web applications. Hands-on experience with front-end frameworks and web development tools, delivering intuitive user interfaces.
          </p>
        </div>

        <aside className="card fade-up">
          <h4 className="accent">Quick Info</h4>
          <ul style={{ paddingLeft: 16 }}>
            <li><strong>Location:</strong> Kolhapur, India</li>
            <li><strong>Email:</strong> tejasvinishelke91@gmail.com</li>
            <li><strong>Phone:</strong> +91 8766742282</li>
            <li><strong>CGPA:</strong> 8.75 (Final-year)</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
