import { motion } from "framer-motion";
import {
  FiCode,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiTool,
  FiFilm,
} from "react-icons/fi";
import { FaBug } from "react-icons/fa";
import "./SkillCard.css";

const iconMap = {
  code: <FiCode />,
  monitor: <FiMonitor />,
  server: <FiServer />,
  database: <FiDatabase />,
  tool: <FiTool />,
  bug: <FaBug />,
  film: <FiFilm />,
};

export default function SkillCard({ category, icon, items, index = 0 }) {
  return (
    <motion.article
      className="skill-card card card-glow"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="skill-card__head">
        <div className="skill-card__icon">{iconMap[icon] || <FiCode />}</div>
        <h3>{category}</h3>
      </div>

      <ul className="skill-card__list">
        {items.map((s) => (
          <li key={s.name} className="skill-card__item">
            <div className="skill-card__item-head">
              <span>{s.name}</span>
              <span className="skill-card__level">{s.level}%</span>
            </div>
            <div className="skill-card__bar">
              <motion.span
                className="skill-card__bar-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
