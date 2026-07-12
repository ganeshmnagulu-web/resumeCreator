import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard.jsx";
import projects, { projectCategories } from "../data/projects.js";
import "./Projects.css";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="projects-page">
      <section className="section projects-page__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">My Work</span>
            <h1>
              Projects & <span className="gradient-text">Case Studies</span>
            </h1>
            <p>
              A curated collection of things I've built while learning full-stack
              development. Each one focuses on solving a real, small problem.
            </p>
          </div>

          {/* Filter chips */}
          <div className="projects-filter">
            {projectCategories.map((c) => (
              <button
                key={c}
                className={
                  "projects-filter__btn" +
                  (filter === c ? " projects-filter__btn--active" : "")
                }
                onClick={() => setFilter(c)}
              >
                {c}
                <span className="projects-filter__count">
                  {c === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="projects-empty">
              No projects in this category yet. Check back soon!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
