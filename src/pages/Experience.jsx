import { motion } from "framer-motion";
import { FiBriefcase, FiExternalLink, FiFilm } from "react-icons/fi";
import Timeline from "../components/Timeline.jsx";
import AchievementCard from "../components/AchievementCard.jsx";
import experience, { vfxWork, internships } from "../data/experience.js";
import education from "../data/education.js";
import achievements from "../data/achievements.js";
import "./Experience.css";

// Convert experience data into timeline shape
const timelineItems = experience.map((e) => ({
  tag: e.duration,
  title: e.role,
  subtitle: e.company,
  description: e.description,
  bullets: e.responsibilities,
  meta: e.type,
}));

const educationItems = education.map((e) => ({
  tag: e.duration,
  title: e.degree,
  subtitle: `${e.field} · ${e.institution}`,
  meta: `Grade: ${e.grade}`,
  description: e.description,
  bullets: e.coursework,
}));

export default function Experience() {
  return (
    <div className="exp-page">
      {/* ============= HERO ============= */}
      <section className="section exp-page__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">My Path</span>
            <h1>
              Experience & <span className="gradient-text">Journey</span>
            </h1>
            <p>
              From compositing frames to composing systems. Here's my full
              professional and academic story.
            </p>
          </div>
        </div>
      </section>

      {/* ============= WORK TIMELINE ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <FiBriefcase /> Work Experience
            </span>
            <h2>Professional Timeline</h2>
          </div>
          <Timeline items={timelineItems} />
        </div>
      </section>

      {/* ============= VFX SECTION ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <FiFilm /> VFX Career Highlights
            </span>
            <h2>Selected VFX Credits</h2>
            <p>
              Four+ years shaping frames for global film, ad, and music
              productions.
            </p>
          </div>

          <div className="vfx-grid">
            <motion.div
              className="vfx-card card card-glow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="vfx-card__type">Feature Films</span>
              <ul>
                {vfxWork.movies.map((m) => (
                  <li key={m}>🎬 {m}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="vfx-card card card-glow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            >
              <span className="vfx-card__type">Commercials</span>
              <ul>
                {vfxWork.commercials.map((c) => (
                  <li key={c}>📺 {c}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="vfx-card card card-glow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="vfx-card__type">Music Videos</span>
              <ul>
                {vfxWork.musicVideos.map((m) => (
                  <li key={m}>🎵 {m}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="vfx-card card card-glow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <span className="vfx-card__type">Short Films</span>
              <ul>
                {vfxWork.shortFilms.map((s) => (
                  <li key={s}>🎥 {s}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============= EDUCATION ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Education</span>
            <h2>Academic Background</h2>
          </div>
          <Timeline items={educationItems} />
        </div>
      </section>

      {/* ============= INTERNSHIPS ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Internships</span>
            <h2>Hands-on Learning</h2>
          </div>
          <div className="intern-grid">
            {internships.map((it, i) => (
              <motion.div
                key={it.id}
                className="card intern-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="chip chip-primary">{it.duration}</span>
                <h3>{it.role}</h3>
                <p className="intern-card__company">{it.company}</p>
                <div className="intern-card__skills">
                  {it.skills.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={it.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <FiExternalLink /> Certificate
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============= ACHIEVEMENTS ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Coding Platforms</span>
            <h2>Achievements & Badges</h2>
            <p>Verified progress on top competitive programming platforms.</p>
          </div>
          <div className="ach-grid">
            {achievements.map((a, i) => (
              <AchievementCard key={a.id} item={a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
