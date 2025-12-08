import React from "react";
import "../components/componentStyles.css";

export default function Projects() {
    return (
        <section id="projects" className="section">
            <h3 className="section-title">Projects</h3>

            <div className="projects-grid">
                <article className="card project-card fade-up">
                    <h4 className="accent">Web-Based Placement Portal</h4>
                    <p><strong>Role:</strong> Front-End Developer</p>
                    <p>Developed a placement portal with features like company profiles, job postings, and analytics.</p>
                    <p className="small-muted"><strong>Technologies:</strong> HTML, CSS, JavaScript (ongoing)</p>
                    <a className="link" href="https://github.com/tejasvini03/E-placement-Cell">Check</a>
                </article>

                <article className="card project-card fade-up">
                    <h4 className="accent">E-Restaurant Website</h4>
                    <p><strong>Role:</strong> Front-End Developer</p>
                    <p>Built a responsive website for online ordering and menu management.</p>
                    <p className="small-muted"><strong>Technologies:</strong> HTML, CSS, Bootstrap</p>
                    <a className="link" href="https://github.com/tejasvini03/E-reataurant/tree/main/project_sy/project_sy">Click Here</a>
                </article>

                <article className="card project-card fade-up">
                    <h4 className="accent">Smart QR Code Integration Projects</h4>
                    <ul>
                        <li>QR-based Student ID system for playgroup students. <a className="link" href="https://student-management-2-teal.vercel.app/">Click Here</a></li>
                        <li>QR code system for tree identification. <a className="link" href="https://mongo-tree.vercel.app/">Click Here</a></li>
                        <li>QR Code System for Brother Chinese Center. <a className="link" href="https://brother-s-chinese-center.vercel.app/">Click Here</a></li>
                    </ul>
                </article>

                <article className="card project-card fade-up">
                    <h4 className="accent">RFID-Based Student Attendance System (Ongoing)</h4>
                    <p><strong>Role:</strong> Front-End Developer</p>
                    <p>Responsive UI integrated with a database and NodeMCU hardware. (Work As Software Developer)</p>
                    <a className="link" href="https://github.com/tejasvini03/Student-Attendenace-System">Click Here</a>
                </article>

                <article className="card project-card fade-up">
                    <h4 className="accent">Flood Relief Allocation System</h4>
                    <p><strong>Role:</strong> Developer</p>
                    <p>Real-time resource matching and allocation dashboard (React) & mobile app (Flutter).</p>
                    <p className="small-muted"><strong>Tech:</strong> React.js, Flutter, Node.js, MongoDB</p>
                    <a className="link" href="https://github.com/tejasvini03/flood-relief-system">Click Here</a>
                </article>
            </div>
        </section>
    );
}
