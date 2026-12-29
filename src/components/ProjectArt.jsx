import React from "react";

// Small drawings for the project cards. Parts with an "a-..." class move on hover (see App.css).
const INK = "#2a211c", BLUE = "#eb6b34", SKY = "#fbd3c1", YELLOW = "#ffc7a8", RED = "#eb6b34", GREEN = "#f4a27f", WHITE = "#fff";

const QR = ["1110101", "1010011", "1110110", "0001001", "1101110", "0110011", "1011101"];

const ART = {
  portal: { bg: YELLOW, draw: (
    <>
      <rect x="46" y="34" width="228" height="150" rx="10" fill={INK} opacity=".18" transform="translate(8 8)" />
      <rect x="46" y="34" width="228" height="150" rx="10" fill={WHITE} />
      <path d="M46 44a10 10 0 0 1 10-10h38v150H56a10 10 0 0 1-10-10z" fill={BLUE} />
      {[56, 74, 92, 110].map((y) => <rect key={y} x="56" y={y} width={y === 56 ? 28 : 22} height="6" rx="3" fill={y === 56 ? YELLOW : SKY} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={106 + i * 54} y="48" width="46" height="30" rx="5" fill={[SKY, YELLOW, "#fde3d8"][i]} />)}
      <g className="a-bars">
        {[34, 52, 42, 66, 58, 78].map((h, i) => <rect key={i} x={108 + i * 26} y={170 - h} width="16" height={h} rx="3" fill={i === 5 ? RED : BLUE} />)}
      </g>
    </>) },
  placement: { bg: SKY, draw: (
    <>
      <rect x="92" y="72" width="136" height="96" rx="10" fill={INK} />
      <path d="M136 72V58a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v14" fill="none" stroke={INK} strokeWidth="10" />
      <path d="M92 104h136v12H92z" fill={BLUE} />
      <rect x="148" y="98" width="24" height="24" rx="5" fill={YELLOW} />
      <g className="a-pop"><circle cx="230" cy="66" r="24" fill={GREEN} /><path d="m219 66 8 8 14-15" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>) },
  restaurant: { bg: RED, draw: (
    <>
      <ellipse cx="160" cy="160" rx="96" ry="12" fill={INK} opacity=".25" />
      <path d="M66 148h188c0 9-8 14-18 14H84c-10 0-18-5-18-14z" fill={WHITE} />
      <g className="a-lift"><path d="M82 142a78 78 0 0 1 156 0z" fill={YELLOW} /><path d="M100 132a62 62 0 0 1 36-44" fill="none" stroke={WHITE} strokeWidth="7" strokeLinecap="round" /><circle cx="160" cy="58" r="9" fill={INK} /></g>
    </>) },
  qr: { bg: GREEN, draw: (
    <>
      <rect x="100" y="38" width="120" height="136" rx="14" fill={INK} opacity=".25" transform="translate(7 7)" />
      <rect x="100" y="38" width="120" height="136" rx="14" fill={WHITE} />
      {QR.flatMap((row, y) => [...row].map((c, x) => c === "1" && <rect key={`${x}${y}`} x={118 + x * 12} y={64 + y * 12} width="12" height="12" fill={INK} />))}
      <rect className="a-scan" x="108" y="60" width="104" height="6" rx="3" fill={RED} />
    </>) },
  rfid: { bg: BLUE, draw: (
    <>
      <g className="a-tap"><rect x="58" y="84" width="112" height="74" rx="10" fill={YELLOW} /><circle cx="84" cy="112" r="12" fill={INK} /><path d="M66 142a18 18 0 0 1 36 0z" fill={INK} /><path d="M114 106h42M114 120h30" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>
      <g className="a-waves" fill="none" stroke={WHITE} strokeWidth="8" strokeLinecap="round"><path d="M196 100a28 28 0 0 1 0 42" /><path d="M214 82a54 54 0 0 1 0 78" /><path d="M232 64a80 80 0 0 1 0 114" /></g>
    </>) },
  flood: { bg: "#fdeae1", draw: (
    <>
      <path d="M116 128V84l44-34 44 34v44z" fill={WHITE} /><path d="m104 90 56-46 56 46" fill="none" stroke={RED} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /><rect x="148" y="92" width="24" height="40" fill={INK} />
      <g className="a-drift"><path d="M-200 134q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V400H-200z" fill={SKY} /></g>
      <g className="a-drift slow"><path d="M-200 158q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V400H-200z" fill={BLUE} /></g>
    </>) },
};

export default function ProjectArt({ name }) {
  const { bg, draw } = ART[name];
  return (
    <div className="art" style={{ background: bg }}>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">{draw}</svg>
    </div>
  );
}
