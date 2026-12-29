import React, { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { useActiveSection } from "../hooks";

const LINKS = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["achievements", "Achievements"],
  ["contact", "Contact"],
];
const IDS = ["top", ...LINKS.map(([id]) => id)];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">T</span>
          {profile.name}
        </a>

        <button
          type="button"
          className={`menu-btn ${open ? "open" : ""}`}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>

        <nav id="site-menu" className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="page-progress" aria-hidden="true" />
    </header>
  );
}
