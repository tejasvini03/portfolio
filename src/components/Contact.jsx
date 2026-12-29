import React, { useState } from "react";
import { profile } from "../data/portfolio";

const FORM_URL = "https://getform.io/f/axovojlb";

export default function Contact() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const response = await fetch(FORM_URL, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      form.reset();
      setState("sent");
    } catch (error) {
      console.error(error);
      setState("error");
    }
  };

  return (
    <section id="contact" className="band yellow">
      <div className="wrap contact">
        <div data-reveal>
          <h2>Get in touch</h2>
          <p className="lead">Have a role, a project or a question? Send me a message.</p>
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={profile.phoneHref}>{profile.phone}</a></dd></div>
            <div><dt>Location</dt><dd>{profile.location}</dd></div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} data-reveal style={{ "--d": "120ms" }}>
          <input type="hidden" name="_captcha" value="false" />
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" type="text" name="name" autoComplete="name" required />
          <label htmlFor="c-email">Your email</label>
          <input id="c-email" type="email" name="email" autoComplete="email" required />
          <label htmlFor="c-message">Message</label>
          <textarea id="c-message" name="message" rows="5" required />
          <button className="btn btn-blue" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className={`form-status ${state}`} role="status">
            {state === "sent" && "Message sent. Thank you, I'll get back to you soon."}
            {state === "error" && `The message could not be sent. Please try again, or email ${profile.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
