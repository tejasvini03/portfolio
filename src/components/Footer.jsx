import React from "react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Profiles">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.hackerrank} target="_blank" rel="noopener noreferrer">HackerRank</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  );
}
