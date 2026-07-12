import SkillCard from "../components/SkillCard.jsx";
import skills from "../data/skills.js";
import "./Skills.css";

export default function Skills() {
  return (
    <div className="skills-page">
      <section className="section skills-page__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">My Toolkit</span>
            <h1>
              Skills & <span className="gradient-text">Technologies</span>
            </h1>
            <p>
              A well-rounded blend of software engineering fundamentals and
              years of creative craft. I keep this list honest — showing what I
              actually use.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((s, i) => (
              <SkillCard
                key={s.category}
                category={s.category}
                icon={s.icon}
                items={s.items}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
