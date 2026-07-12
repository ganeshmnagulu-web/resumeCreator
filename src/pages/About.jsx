import { motion } from "framer-motion";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiGlobe,
  FiCheckCircle,
  FiUser,
  FiHeart,
  FiZap,
} from "react-icons/fi";
import Timeline from "../components/Timeline.jsx";
import profile from "../data/profile.js";
import "./About.css";

const timeline = [
  {
    tag: "2018 – 2022",
    title: "Bachelor of Engineering (B.E.)",
    subtitle: "Computer Science and Engineering • KLN College of Engineering",
    description:
      "Built a strong foundation in computer science, software engineering, databases, and programming. Developed analytical thinking and problem-solving skills through academic projects and coursework.",
    bullets: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Object-Oriented Programming",
      "Software Engineering",
    ],
  },
  {
    tag: "Nov 2022 – Nov 2023",
    title: "VFX Compositor | Roto/Prep Artist",
    subtitle: "Screen Artz",
    description:
      "Worked on international feature films, commercials, music videos, and short films. Collaborated with VFX supervisors and artists to deliver production-quality visual effects within strict deadlines.",
    bullets: [
      "Digital Compositing using NukeX",
      "Rotoscoping, Paint & Prep, Keying",
      "CG Integration and Multi-pass Compositing",
      "Feature Films: The Creator, Divinity, Spirited",
    ],
  },
  {
    tag: "2023 – 2026",
    title: "Operations Assistant",
    subtitle: "Family Business",
    description:
      "Supported day-to-day business operations, coordinated product distribution, managed customer communication, and handled commission-based transactions while preparing for a transition into software development.",
  },
  {
    tag: "2024 – Present",
    title: "Full Stack Java Development",
    subtitle: "Self-Learning & Personal Projects",
    description:
      "Focused on mastering modern software development through hands-on projects, online courses, and continuous learning. Built full-stack applications and strengthened problem-solving skills.",
    bullets: [
      "Java, Spring Boot",
      "React.js, HTML, CSS, JavaScript",
      "Node.js, Express.js, REST APIs",
      "MySQL, Firebase, Git & GitHub",
      "Python (Machine Learning), Razorpay Integration",
    ],
  },
  {
    tag: "Present",
    title: "Open to Work",
    subtitle: "Full Stack Java Developer | Software Engineer",
    description:
      "Actively seeking Software Developer opportunities where I can contribute to real-world applications, collaborate with experienced engineers, and continue growing as a Full Stack Java Developer.",
  },
];

export default function About() {
  return (
    <div className="about">
      <section className="section about__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">About Me</span>
            <h1>
              A visual artist rewiring for <span className="gradient-text">software</span>.
            </h1>
            <p>{profile.longSummary}</p>
          </div>

          {/* Personal Info Grid */}
          <div className="about__info-grid">
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <FiUser className="about__info-icon" />
              <span className="about__info-lbl">Name</span>
              <span className="about__info-val">{profile.name}</span>
            </motion.div>
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            >
              <FiMapPin className="about__info-icon" />
              <span className="about__info-lbl">Location</span>
              <span className="about__info-val">{profile.location}</span>
            </motion.div>
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <FiMail className="about__info-icon" />
              <span className="about__info-lbl">Email</span>
              <a href={`mailto:${profile.email}`} className="about__info-val">
                {profile.email}
              </a>
            </motion.div>
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <FiPhone className="about__info-icon" />
              <span className="about__info-lbl">Phone</span>
              <a href={`tel:${profile.phone}`} className="about__info-val">
                {profile.phone}
              </a>
            </motion.div>
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <FiGlobe className="about__info-icon" />
              <span className="about__info-lbl">Languages</span>
              <span className="about__info-val">
                {profile.languages.join(" · ")}
              </span>
            </motion.div>
            <motion.div
              className="card about__info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <FiCheckCircle className="about__info-icon" />
              <span className="about__info-lbl">Availability</span>
              <span className="about__info-val">{profile.availability}</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Journey</span>
            <h2>The Path So Far</h2>
            <p>Every chapter shaped how I think and build today.</p>
          </div>
          <Timeline items={timeline} />
        </div>
      </section>

      {/* Interests + Soft Skills */}
      <section className="section">
        <div className="container about__two-col">
          <motion.div
            className="card about__panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="about__panel-head">
              <div className="about__panel-icon">
                <FiHeart />
              </div>
              <h3>Interests</h3>
            </div>
            <div className="about__chips">
              {profile.interests.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="card about__panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="about__panel-head">
              <div className="about__panel-icon">
                <FiZap />
              </div>
              <h3>Soft Skills</h3>
            </div>
            <div className="about__chips">
              {profile.softSkills.map((s) => (
                <span key={s} className="chip chip-primary">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
