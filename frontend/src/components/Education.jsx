
import { useState } from "react";
import { education } from "../data/profile.js";

export default function Education() {
  const [expanded, setExpanded] = useState({});

  const toggleDetails = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section id="education" className="section education-section">

      <div className="education-heading">
        <span className="about-tag">MY JOURNEY</span>
        <h2 className="section-title">
          Education <span>& Learning</span>
        </h2>
        <p>My academic journey and technical development.</p>
      </div>

      <div className="timeline">

        {education.map((edu, i) => (
          <div key={i} className="timeline-item">

            <div className="timeline-marker">
              <span className="timeline-dot"></span>
            </div>

            <div className="timeline-content">

              <div className="timeline-top">
                <span className="timeline-dates">
                  <span>📅</span>
                  {edu.start} – {edu.end}
                </span>

                {edu.grade && (
                  <span className="timeline-grade">
                    ⭐ {edu.grade}
                  </span>
                )}
              </div>

              <h3 className="timeline-degree">
                {edu.degree}
              </h3>

              <p className="timeline-institution">
                🎓 {edu.institution}
              </p>

              {edu.location && (
                <p className="timeline-location">
                  📍 {edu.location}
                </p>
              )}

              <button
                className="education-toggle"
                onClick={() => toggleDetails(i)}
                aria-expanded={!!expanded[i]}
              >
                {expanded[i] ? "Show Less" : "Explore Highlights"}
                <span className={expanded[i] ? "rotated" : ""}>
                  ↓
                </span>
              </button>

              {expanded[i] && edu.highlights?.length > 0 && (
                <ul className="timeline-highlights">
                  {edu.highlights.map((highlight, j) => (
                    <li key={j}>
                      <span className="highlight-check">✦</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
