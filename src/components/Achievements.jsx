import React from "react";
import "../components/componentStyles.css";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <h3 className="section-title">Achievements</h3>

      <div className="achievements-grid">

        {/* C++ Certificate */}
        <div className="card fade-up">
          <h4 className="accent">C++ Certification</h4>
          <p>
            Earned Certification in C++ for fundamental programming skills.{" "}
            <a
              href="https://your-cpp-certificate-link.com"
              target="_blank"
              rel="noopener noreferrer"
              className="exp-link"
            >
              🔗 Check
            </a>
          </p>
        </div>

        {/* HackerRank Badges */}
        <div className="card fade-up">
          <h4 className="accent">HackerRank Badges</h4>
          <ul>
            <li>
              Golden Badge in SQL for excellence in database querying.{" "}
              <a
                href="https://www.hackerrank.com/profile/tejasvinishelke1"
                target="_blank"
                rel="noopener noreferrer"
                className="exp-link"
              >
                🔗 Check
              </a>
            </li>

            <li>
              Silver Badge in Problem Solving.{" "}
              <a
                href="https://www.hackerrank.com/profile/tejasvinishelke1"
                target="_blank"
                rel="noopener noreferrer"
                className="exp-link"
              >
                🔗 Check
              </a>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
