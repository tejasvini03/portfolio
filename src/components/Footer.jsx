import React from "react";
import "../components/componentStyles.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{maxWidth:1100, margin: "0 auto", display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div>
          <strong>Tejasvini Shelke</strong>
          <div className="small-muted">Final-year CSE | Front-End Developer</div>
        </div>

        <div>
          <a className="link" href="https://www.linkedin.com/in/Tejasvini03" target="_blank" rel="noreferrer">LinkedIn</a>
          <span style={{marginLeft:12}} />
          <a className="link" href="https://www.hackerrank.com/Tejasvini03" target="_blank" rel="noreferrer">HackerRank</a>
        </div>
      </div>

      <div style={{textAlign:"center", marginTop:12, color:"#9f9f9f", fontSize:13}}>
        © {new Date().getFullYear()} Tejasvini Shelke. All rights reserved.
      </div>
    </footer>
  );
}
