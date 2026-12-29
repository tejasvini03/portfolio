import React from "react";
import { projects } from "../data/portfolio";
import ProjectArt from "./ProjectArt";

function LinkButton({ href, label, title }) {
  return (
    <a className="link-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`}>
      {label}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 13 13 3M5 3h8v8" />
      </svg>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <h2 data-reveal>Projects</h2>
        <div className="projects">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`project ${p.featured ? "featured" : ""} ${p.wide ? "wide" : ""}`}
              data-reveal
            >
              <ProjectArt name={p.art} />
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.tech && <p className="tech">{p.tech.join(", ")}</p>}
                {p.note && <p className="note">{p.note}</p>}
                {p.items && (
                  <ul className="sub-projects">
                    {p.items.map((item) => (
                      <li key={item.href}>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                        <LinkButton href={item.href} label="Open site" title={item.title} />
                      </li>
                    ))}
                  </ul>
                )}
                {p.code && <LinkButton href={p.code} label="View code" title={p.title} />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
