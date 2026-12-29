import React from "react";
import photo from "../assets/your-photo.jpg";
import resume from "../assets/resume.pdf";
import { profile } from "../data/portfolio";
import { useRotatingIndex } from "../hooks";
import Parasol from "./Parasol";

export default function Hero() {
  const index = useRotatingIndex(profile.buildsWith.length, 2200);

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-role">{profile.role} in {profile.location}</p>

          <h1 aria-label={profile.name}>
            {profile.name.split(" ").map((word, w) => (
              <span className="word" key={word} aria-hidden="true">
                {[...word].map((letter, i) => (
                  <span className="letter" key={i} style={{ "--i": w * 5 + i }}>{letter}</span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <p className="hero-builds" aria-hidden="true">
            Building with <span className="swap" key={index}>{profile.buildsWith[index]}</span>
          </p>

          <div className="actions">
            <a className="btn btn-yellow" href="#projects">View projects</a>
            <a className="btn btn-line" href={resume} download="Tejasvini-Shelke-Resume.pdf">Download resume</a>
          </div>

          <div className="hero-social">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer">HackerRank</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>

        <div className="hero-photo">
          <Parasol />
          <div className="photo-arch">
            <img src={photo} alt={`Portrait of ${profile.name}`} width="1280" height="576" fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
