function gradientFor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h1 = Math.abs(hash) % 360;
  const h2 = (h1 + 60) % 360;
  return `linear-gradient(135deg, hsl(${h1} 70% 45%), hsl(${h2} 70% 35%))`;
}

export default function ProjectCard({ project }) {
  const initial = project.name.charAt(0).toUpperCase();

  return (
    <article className="card">
      <div
        className="thumb"
        style={{
          backgroundImage: project.thumbnail
            ? `url(${project.thumbnail})`
            : gradientFor(project.name),
        }}
      >
        {!project.thumbnail && <span className="thumb-initial">{initial}</span>}
      </div>
      <div className="card-body">
        <div className="card-head">
          <h3>{project.name}</h3>
          <span className="stars">⭐ {project.stars}</span>
        </div>
        <p className="card-desc">{project.description}</p>
        <div className="badges">
          {project.language && <span className="badge">{project.language}</span>}
          {project.topics.slice(0, 3).map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
        <div className="card-links">
          <a href={project.url} target="_blank" rel="noreferrer">Code ↗</a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>
          )}
        </div>
      </div>
    </article>
  );
}
