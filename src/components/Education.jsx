import React from "react";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="band ink">
      <div className="wrap">
        <h2 data-reveal>Education</h2>
        <ul className="education">
          {education.map((e, i) => (
            <li key={e.title} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <strong className="score">{e.score}{e.unit && <small> {e.unit}</small>}</strong>
              <div>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
              </div>
              <span className="year">{e.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
