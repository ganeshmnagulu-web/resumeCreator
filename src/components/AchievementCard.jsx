import { motion } from "framer-motion";
import { FaHackerrank, FaGithub } from "react-icons/fa";
import { SiLeetcode, SiCodechef } from "react-icons/si";
import { FiExternalLink, FiStar } from "react-icons/fi";
import "./AchievementCard.css";

const iconMap = {
  hackerrank: <FaHackerrank />,
  leetcode: <SiLeetcode />,
  codechef: <SiCodechef />,
  github: <FaGithub />,
};

export default function AchievementCard({ item, index = 0 }) {
  return (
    <motion.article
      className="ach-card card card-glow"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      style={{ "--brand": item.color }}
    >
      <div className="ach-card__head">
        <div className="ach-card__icon">
          {iconMap[item.icon] || <FiStar />}
        </div>
        <div>
          <h3>{item.platform}</h3>
          <a
            href={item.profile}
            target="_blank"
            rel="noreferrer"
            className="mono ach-card__link"
          >
            View profile <FiExternalLink />
          </a>
        </div>
      </div>

      <div className="ach-card__stats">
        <div>
          <span className="ach-card__num">{item.problemsSolved}+</span>
          <span className="ach-card__lbl">Problems</span>
        </div>
        <div>
          <span className="ach-card__num">{item.badges.length}</span>
          <span className="ach-card__lbl">Badges</span>
        </div>
        <div>
          <span className="ach-card__num">{item.stars}</span>
          <span className="ach-card__lbl">
            {item.icon === "github" ? "Repos" : "Stars"}
          </span>
        </div>
      </div>

      <div className="ach-card__badges">
        {item.badges.map((b) => (
          <span key={b} className="chip">
            {b}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
