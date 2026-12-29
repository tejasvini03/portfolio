import React from "react";
import { about, stats } from "../data/portfolio";
import { useCountUp } from "../hooks";

function Stat({ value, decimals = 0, suffix = "", label }) {
  const [ref, shown] = useCountUp(value);
  return (
    <li ref={ref}>
      <strong>{shown.toFixed(decimals)}{suffix}</strong>
      <span>{label}</span>
    </li>
  );
}

export default function About() {
  return (
    <section id="about" className="band">
      <div className="wrap about">
        <div data-reveal>
          <h2>About me</h2>
          <p className="lead">{about.lead}</p>
          <p>{about.body}</p>
        </div>
        <ul className="stats" data-reveal style={{ "--d": "120ms" }}>
          {stats.map((s) => <Stat key={s.label} {...s} />)}
        </ul>
      </div>
    </section>
  );
}
