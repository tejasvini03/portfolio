import React from "react";
import { skillGroups } from "../data/portfolio";

export default function Skills() {
  const all = skillGroups.flatMap((g) => g.items);
  return (
    <section id="skills" className="skills">
      {/* moving strip: decorative repeat of the list below */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((n) => (
            <div className="marquee-set" key={n}>
              {all.map((s) => <span key={s}>{s}</span>)}
            </div>
          ))}
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <h2 data-reveal>Technical skills</h2>
          <div className="skill-groups">
            {skillGroups.map((g, i) => (
              <div key={g.title} data-reveal style={{ "--d": `${i * 80}ms` }}>
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
