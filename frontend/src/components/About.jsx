
import { useState } from "react";
import { about, skills, profile } from "../data/profile.js";

const ICONS = {
  HTML5: "🌐",
  CSS3: "🎨",
  JavaScript: "JS",
  React: "⚛️",
  "Node.js": "⬢",
  Python: "🐍",
  Networking: "🌐",
  TypeScript: "TS",
  Vite: "⚡",
  Tailwind: "🎨",
  FastAPI: "🚀",
  PostgreSQL: "🐘",
  Cybersecurity: "🔐",
  "Ethical Hacking": "🛡️",
  "Network Security": "🔒",
  Git: "🔀",
  GitHub: "🐙",
  "VS Code": "💻",
  MongoDB: "🍃",
};

export default function About() {
  const [activeSkill, setActiveSkill] = useState("All");

  const categories = ["All", ...Object.keys(skills)];

  const visibleSkills =
    activeSkill === "All"
      ? Object.entries(skills)
      : [[activeSkill, skills[activeSkill]]];

  return (
    <section id="about" className="section about-section">

      <div className="about-heading">
        <span className="about-tag">GET TO KNOW ME</span>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        <p>Discover my journey, passion, and technical skills.</p>
      </div>

      <div className="about-grid">

        {/* Profile Card */}
        <div className="about-photo-wrap">
        <div className="about-photo">
        <div className="profile-glow"></div>
        {profile.avatar ? (
          <img src={profile.avatar} alt={profile.name} />
        ) : (
          <span>{profile.name.charAt(0).toUpperCase()}</span>
        )}
         </div>

          <h3>{profile.name}</h3>
          <p className="profile-role">{profile.role}</p>

          <p className="about-photo-caption">
            📍 {profile.location}
          </p>

          <div className="profile-status">
            <span className="status-dot"></span>
            Passionate about Technology
          </div>
        </div>

        {/* About Text */}
        <div className="about-text">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-paragraph">
              {paragraph}
            </p>
          ))}

          <div className="about-highlight">
            <span>💡</span>
            <p>
              Always learning. Always building. Always exploring new
              possibilities in technology.
            </p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="skills-section">
        <div className="skills-heading">
          <span className="about-tag">MY EXPERTISE</span>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies and tools I'm learning and working with.</p>
        </div>

        {/* Interactive Filters */}
         
{/* Interactive Skill Filters */}
        <div className="skill-filters">
        {categories.map((category) => (
        <button
        key={category}
        className={`skill-filter ${
         activeSkill === category ? "active" : ""
        }`}
        onClick={() => setActiveSkill(category)}
          aria-pressed={activeSkill === category}
        >
          <span className="filter-text">{category}</span>
          <span className="filter-arrow">↗</span>
        </button>
        ))}
        </div>

        {/* Skill Cards */}
        <div className="skills">
          {visibleSkills.map(([group, items]) => (
            <div key={group} className="skill-group">
              <h3>{group}</h3>

              <div className="skill-list">
                {items.map((skill, index) => (
                  <div
                    key={skill}
                    className="skill-card"
                    style={{ "--i": index }}
                  >
                    <span className="chip-ico">
                      {ICONS[skill] || "✦"}
                    </span>
                    <span>{skill}</span>
                    <span className="skill-arrow">↗</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
