import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";
import "./ProjectCard.css";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className="project-card card card-glow"
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
    >
      <div className="project-card__media">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="project-card__overlay">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub repository">
              <FiGithub />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
              <FiExternalLink />
            </a>
          )}
        </div>
        {project.featured && (
          <span className="project-card__badge">
            <FiStar /> Featured
          </span>
        )}
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-card__tech">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm"
          >
            <FiGithub /> Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
