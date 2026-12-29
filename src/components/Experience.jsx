import React from "react";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="band pale">
      <div className="wrap">
        <h2 data-reveal>Experience</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company + job.role} className={job.current ? "current" : ""} data-reveal>
              <p className="job-dates">{job.dates}</p>
              <div className="job">
                <h3>{job.role}</h3>
                <p className="job-company">{job.company}, {job.place}</p>
                <ul>
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {job.link && (
                  <a className="text-link" href={job.link} target="_blank" rel="noopener noreferrer">
                    See the LinkedIn post
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
