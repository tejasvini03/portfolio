import React, { useState } from "react";
import "../components/componentStyles.css";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://getform.io/f/axovojlb", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        alert("Your message has been sent!"); // Show alert
        setStatus("Message sent!");
        form.reset(); // Clear the form
      } else {
        alert("Failed to send message. Please try again.");
        setStatus("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again.");
      setStatus("Failed to send message.");
    }
  };

  return (
    <section id="contact" className="section">
      <h3 className="section-title">Contact</h3>

      <div className="contact-grid">
        <div className="card fade-up">
          <h4 className="accent">Get in touch</h4>
          <p><strong>Tejasvini Shelke</strong></p>
          <p>Phone: +91 8766742282</p>
          <p>Email: tejasvinishelke91@gmail.com</p>
          <p>Location: Kolhapur, India</p>
          <p>LinkedIn: Tejasvini03</p>
          <p>HackerRank: Tejasvini03</p>
        </div>

        <form className="card contact-form fade-up" onSubmit={handleSubmit}>
          <input type="hidden" name="_captcha" value="false" />

          <label>
            <div className="small-muted">Your name</div>
            <input type="text" name="name" placeholder="Your name" required />
          </label>

          <label>
            <div className="small-muted">Your email</div>
            <input type="email" name="email" placeholder="Your email" required />
          </label>

          <label>
            <div className="small-muted">Message</div>
            <textarea name="message" placeholder="Say hi..." rows="5" required></textarea>
          </label>

          <div style={{ marginTop: 10 }}>
            <button className="btn btn-primary" type="submit">Send Message</button>
          </div>
          {status && <p style={{ color: "green" }}>{status}</p>}
        </form>
      </div>
    </section>
  );
}
