import React from "react";
import { achievements, leadership } from "../data/portfolio";

export default function Achievements() {
  return (
    <section id="achievements" className="band">
      <div className="wrap">
        <h2 data-reveal>Achievements and leadership</h2>
        <ul className="medals">
          {achievements.map((a, i) => (
            <li key={a.title} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <svg className={`medal ${a.medal}`} viewBox="0 0 64 80" aria-hidden="true">
                <path d="M18 42 10 76l12-5 8 8 6-32zM46 42l8 34-12-5-8 8-6-32z" fill="#ef3e36" />
                <circle cx="32" cy="28" r="26" className="rim" />
                <circle cx="32" cy="28" r="19" className="face" />
                <path d="m32 16 3.7 7.6 8.3 1.2-6 5.9 1.4 8.3-7.4-3.9-7.4 3.9 1.4-8.3-6-5.9 8.3-1.2z" fill="#fff" />
              </svg>
              <div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                {a.href && <a className="text-link" href={a.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${a.title} on HackerRank`}>View on HackerRank</a>}
              </div>
            </li>
          ))}
        </ul>
        <div className="leadership">
          {leadership.map((l, i) => (
            <div key={l.title} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <h3>{l.title}</h3>
              <ul>{l.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
