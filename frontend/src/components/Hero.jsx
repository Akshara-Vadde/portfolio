
import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";

const roles = [
  "Frontend Developer",
  "Web Developer",
  "Networking Enthusiast",
  "Cybersecurity Learner",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let index = 0;

    setDisplayedText("");

    const typing = setInterval(() => {
      index++;
      setDisplayedText(currentRole.slice(0, index));

      if (index >= currentRole.length) {
        clearInterval(typing);
      }
    }, 90);

    const nextRole = setTimeout(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => {
      clearInterval(typing);
      clearTimeout(nextRole);
    };
  }, [roleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-inner">

        <div className="hero-status">
          <span className="hero-status-dot"></span>
          Welcome to my digital space
        </div>

        <p className="hero-eyebrow">
          // {profile.role.toLowerCase()}
        </p>

        <h1 className="hero-title">
          Hi, I'm <span className="accent">{profile.name}</span>.
          <br />
          I create <span className="hero-gradient">digital experiences.</span>
        </h1>

        <div className="hero-typing">
          <span className="typing-prefix">I'm a </span>
          <span className="typing-text">{displayedText}</span>
          <span className="typing-cursor">|</span>
        </div>

        <p className="hero-description">
          {profile.tagline} Passionate about web development,
          computer networking, and exploring the world of cybersecurity.
        </p>

        

        <div className="hero-ctas">

          <button
            className="hero-action-btn project-btn"
            onClick={() => scrollTo("projects")}
          >
            <span className="btn-icon">⌘</span>
            <span className="btn-content">
              <small>EXPLORE MY WORK</small>
              <strong>View Projects</strong>
            </span>
            <span className="btn-arrow">↗</span>
          </button>

          <button
            className="hero-action-btn connect-btn"
            onClick={() => scrollTo("contact")}
          >
            <span className="btn-icon">✉</span>
            <span className="btn-content">
              <small>HAVE AN IDEA?</small>
              <strong>Let's Connect</strong>
            </span>
            <span className="btn-arrow">↗</span>
          </button>

          <a
            className="hero-resume-btn"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Download Résumé</span>
            <span>↓</span>
          </a>

        </div>



        <div className="hero-tech">
          <span>Exploring</span>
          <span className="tech-item">React</span>
          <span className="tech-separator">/</span>
          <span className="tech-item">JavaScript</span>
          <span className="tech-separator">/</span>
          <span className="tech-item">Cybersecurity</span>
        </div>
      </div>

      <button
        className="hero-scroll"
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About section"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line"></span>
      </button>

      <div className="hero-decoration decoration-one">{"< />"}</div>
      <div className="hero-decoration decoration-two">{"{ }"}</div>
    </section>
  );
}
