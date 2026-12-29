import React from "react";

// Striped parasol seen from above, like the ones in the profile photo.
const COLORS = ["#ef3e36", "#ffc629", "#22a35a", "#6fb4ff"];
const PANELS = 12;
const point = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

export default function Parasol({ className = "" }) {
  const step = (Math.PI * 2) / PANELS;
  return (
    <svg className={`parasol ${className}`} viewBox="-104 -104 208 208" aria-hidden="true">
      {Array.from({ length: PANELS }, (_, i) => {
        const a = i * step;
        return (
          <g key={i}>
            <path d={`M0 0 L${point(100, a)} Q${point(90, a + step / 2)} ${point(100, a + step)}Z`} fill={COLORS[i % 4]} />
            <path d={`M0 0 L${point(94.5, a + step / 2)} L${point(100, a + step)}Z`} fill="#0b1550" opacity=".13" />
            <circle cx={100 * Math.cos(a)} cy={100 * Math.sin(a)} r="2" fill="#fff" />
          </g>
        );
      })}
      <circle r="5" fill="#fff" />
    </svg>
  );
}
