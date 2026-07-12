import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import {
  FiDownload,
  FiArrowRight,
  FiMail,
  FiMapPin,
  FiCircle,
} from "react-icons/fi";
import TypingEffect from "../components/TypingEffect.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CertificateCard from "../components/CertificateCard.jsx";
import profile from "../data/profile.js";
import projects from "../data/projects.js";
import certificates from "../data/certificates.js";
import skills from "../data/skills.js";
import "./Home.css";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const latestCerts = certificates.slice(0, 3);
  const miniSkills = skills.flatMap((c) => c.items).slice(0, 12);

  return (
    <div className="home">
      {/* ============= HERO ============= */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__blob hero__blob--1" />
          <div className="hero__blob hero__blob--2" />
          <div className="hero__grid" />
        </div>

        <div className="container hero__inner">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              className="hero__status"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <FiCircle className="hero__status-dot" /> Available for hire
            </motion.span>

            <h1 className="hero__title">
              Hello, I'm <span className="gradient-text">Ganesh M</span>
              <br />
              <span className="hero__role">
                <TypingEffect words={profile.typingRoles} />
              </span>
            </h1>

            <p className="hero__summary">{profile.summary}</p>

            <div className="hero__cta">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <FiDownload /> Download Resume
              </a>
              <Link to="/projects" className="btn btn-outline">
                View Projects <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                <FiMail /> Contact Me
              </Link>
            </div>

            <div className="hero__socials">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href={profile.socials.hackerrank} target="_blank" rel="noreferrer" aria-label="HackerRank">
                <FaHackerrank />
              </a>
              <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
                <SiLeetcode />
              </a>
              <a href={profile.socials.email} aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </motion.div>

          {/* Hero image / avatar placeholder */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="hero__avatar">
              <div className="hero__avatar-inner">
                <span>GM</span>
              </div>
              <div className="hero__ring hero__ring--1" />
              <div className="hero__ring hero__ring--2" />
            </div>
            <div className="hero__badges">
              <motion.div
                className="hero__badge"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <span>☕</span> Java
              </motion.div>
              <motion.div
                className="hero__badge hero__badge--2"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3.6, delay: 0.5 }}
              >
                <span>⚛</span> React
              </motion.div>
              <motion.div
                className="hero__badge hero__badge--3"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.2, delay: 1 }}
              >
                <span>🎬</span> VFX
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============= STATS ============= */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {profile.stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="stat card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="stat__num gradient-text">{s.value}</div>
                <div className="stat__lbl">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============= MINI SKILLS ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Tech Stack</span>
            <h2>Technologies I work with</h2>
            <p>A quick glance at the tools shaping my day-to-day.</p>
          </div>
          <div className="mini-skills">
            {miniSkills.map((s, i) => (
              <motion.span
                key={i}
                className="mini-skill"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
              >
                {s.name}
              </motion.span>
            ))}
          </div>
          <div className="home__cta-row">
            <Link to="/skills" className="btn btn-outline">
              Explore all skills <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ============= FEATURED PROJECTS ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Selected Work</span>
            <h2>Featured Projects</h2>
            <p>Handpicked projects that showcase what I love to build.</p>
          </div>
          <div className="grid grid-3">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
          <div className="home__cta-row">
            <Link to="/projects" className="btn btn-primary">
              See all projects <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ============= LATEST CERTIFICATES ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Recognition</span>
            <h2>Latest Certificates</h2>
            <p>A snapshot of the latest verified certificates.</p>
          </div>
          <div className="grid grid-3">
            {latestCerts.map((c, i) => (
              <CertificateCard key={c.id} cert={c} index={i} />
            ))}
          </div>
          <div className="home__cta-row">
            <Link to="/certificates" className="btn btn-outline">
              View all certificates <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ============= TIMELINE PREVIEW ============= */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Journey</span>
            <h2>From VFX to Code</h2>
            <p>My path — briefly, in three chapters.</p>
          </div>
          <div className="journey">
            <motion.div
              className="journey__item card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="chip chip-primary">2019 – 2023</span>
              <h3>VFX Compositor</h3>
              <p>
                Delivered shots for feature films, commercials & music videos.
                Learned the value of precision, feedback loops, and shipping.
              </p>
            </motion.div>
            <motion.div
              className="journey__item card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="chip chip-primary">2023 – 2024</span>
              <h3>Career Break & Operations</h3>
              <p>
                Supported the family business while planning a deliberate move
                into software engineering.
              </p>
            </motion.div>
            <motion.div
              className="journey__item card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="chip chip-primary">2024 – Now</span>
              <h3>Full Stack Java Developer</h3>
              <p>
                Building projects, earning certifications, and preparing to
                join a great engineering team.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============= FINAL CTA ============= */}
      <section className="section">
        <div className="container">
          <motion.div
            className="cta-card card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span className="chip chip-primary">
                <FiCircle /> {profile.status}
              </span>
              <h2>Let's build something great together.</h2>
              <p>
                I'm actively interviewing for Software Developer / Full Stack
                Java Developer roles. Based in {profile.location}.
              </p>
            </div>
            <div className="cta-card__actions">
              <Link to="/contact" className="btn btn-primary">
                Hire Me <FiArrowRight />
              </Link>
              <a href={`mailto:${profile.email}`} className="btn btn-outline">
                <FiMail /> {profile.email}
              </a>
              <span className="cta-card__loc">
                <FiMapPin /> {profile.location}
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
