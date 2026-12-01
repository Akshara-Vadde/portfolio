import { useMemo, useState } from "react";
import useProjects from "../hooks/useProjects.js";
import useDebounce from "../hooks/useDebounce.js";
import ProjectCard from "./ProjectCard.jsx";
import ProjectSkeleton from "./ProjectSkeleton.jsx";

export default function Projects() {
  const { projects, loading, error } = useProjects();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [sort, setSort] = useState("updated");
  const debounced = useDebounce(query, 300);

  const languages = useMemo(() => {
    const set = new Set(projects.map((p) => p.language).filter(Boolean));
    return [...set];
  }, [projects]);

  const visible = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    let list = projects.filter((p) => {
      if (language && p.language !== language) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (sort === "updated")
      list.sort((a, b) => new Date(b.updated) - new Date(a.updated));
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [projects, debounced, language, sort]);

  const reset = () => {
    setQuery("");
    setLanguage("");
  };

  return (
    <section id="projects" className="section">
      <div className="projects-heading">
        <span className="about-tag">MY WORK</span>
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
      </div>

      <div className="controls">
        <input
          className="search"
          placeholder="Search projects…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="">All languages</option>
          {languages.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="updated">Recently updated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      {loading && (
        <div className="grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProjectSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <div className="error-banner">
          Could not load projects. ({error})
        </div>
      )}

      {!loading && !error && visible.length === 0 && (
        <div className="empty">
          <p>No projects match your filters.</p>
          <button className="btn ghost" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}

      {!loading && !error && visible.length > 0 && (
        <div className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}