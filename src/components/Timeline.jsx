import { motion } from "framer-motion";
import "./Timeline.css";

/**
 * Vertical timeline. Renders a list of items with dot / connector / card.
 * `items` shape: { title, subtitle, meta, description, bullets?, tag? }
 */
export default function Timeline({ items = [] }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="timeline__item"
          initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
        >
          <div className="timeline__dot" />
          <div className="timeline__card card">
            {item.tag && <span className="chip chip-primary">{item.tag}</span>}
            <h3>{item.title}</h3>
            {item.subtitle && (
              <p className="timeline__subtitle">{item.subtitle}</p>
            )}
            {item.meta && <p className="timeline__meta mono">{item.meta}</p>}
            {item.description && <p>{item.description}</p>}
            {item.bullets && (
              <ul className="timeline__bullets">
                {item.bullets.map((b, k) => (
                  <li key={k}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
