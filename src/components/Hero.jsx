import React from "react";

export default function Hero() {
    return (
        <section id="hero" className="hero">
            <div className="hero-left">
                <h1>Hi, I'm <span>Tejasvini Shelke</span></h1>
                <h3>Front-End Web Developer • CSE Student</h3>
                <p className="lead">
                    Enthusiastic and detail-oriented third-year Computer Science and Engineering student
                    with a CGPA of <strong>8.75</strong>. Specializing in HTML, CSS, JavaScript & Bootstrap.
                </p>

                <div className="hero-cta">
                    <a className="btn primary" href="#projects">View Projects</a>
                    <a className="btn outline" href="/resume.pdf" target="_blank" rel="noreferrer">Download Resume</a>
                </div>

                <div className="contact-row">
                    <div><strong>Phone:</strong> +91 8766742282</div>
                    <div><strong>Email:</strong> tejasvinishelke91@gmail.com</div>
                </div>
            </div>

            <div className="hero-right">
                {/* Photo from public folder */}
                <div className="photo-frame">
                    <img src="/your-photo.jpg" alt="Tejasvini Shelke" />
                </div>
            </div>
        </section>
    );
}
