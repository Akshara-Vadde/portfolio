
import { useState } from "react";
import { profile } from "../data/profile.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-content">
        <span className="contact-badge">
          <span className="status-dot"></span>
          Open to opportunities
        </span>

        <h2 className="section-title">
          Let's Build Something <span>Amazing.</span>
        </h2>

        <p className="contact-lead">
          Have an exciting project, collaboration idea, or opportunity?
          I'm always interested in connecting with creative people and
          exploring new technologies.
        </p>

        <div className="contact-links">
          <a
            className="btn primary contact-btn"
            href={`mailto:${profile.email}`}
          >
            Let's Talk <span>↗</span>
          </a>

          <a
            className="btn ghost contact-btn"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span>↗</span>
          </a>

          <a
            className="btn ghost contact-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span>↗</span>
          </a>
        </div>

        <div className="email-copy" onClick={copyEmail} role="button" tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") copyEmail();
          }}
        >
          <span>✉</span>
          <span>{profile.email}</span>
          <span className="copy-label">
            {copied ? "Copied ✓" : "Copy email"}
          </span>
        </div>
      </div>

      <div className="contact-footer">
        Designed & Built by <strong>{profile.name}</strong> 💜
      </div>
    </section>
  );
}
