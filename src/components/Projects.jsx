import React from "react";
import { projects } from "../data/portfolio";
import ProjectArt from "./ProjectArt";

export default function Projects() {
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <h2 data-reveal>Projects</h2>
        <div className="projects">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`project ${p.featured ? "featured" : ""}`}
              data-reveal
              style={{ "--d": `${(i % 3) * 80}ms` }}
            >
              <ProjectArt name={p.art} />
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.tech && <p className="tech">{p.tech.join(", ")}</p>}
                {p.note && <p className="note">{p.note}</p>}
                {p.links && (
                  <div className="project-links">
                    {p.links.map((l) => (
                      <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${p.title}`}>
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
