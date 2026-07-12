import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiMail, FiPhone, FiMapPin, FiGlobe } from "react-icons/fi";
import ContactForm from "../components/ContactForm.jsx";
import profile from "../data/profile.js";
import "./Contact.css";

const socialCards = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    url: (p) => p.socials.github,
    handle: "@ganeshm",
    color: "#8b5cf6",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    url: (p) => p.socials.linkedin,
    handle: "in/ganesh-m-b28a05421",
    color: "#0a66c2",
  },
  {
    name: "HackerRank",
    icon: <FaHackerrank />,
    url: (p) => p.socials.hackerrank,
    handle: "@ganeshm",
    color: "#2ec866",
  },
  {
    name: "LeetCode",
    icon: <SiLeetcode />,
    url: (p) => p.socials.leetcode,
    handle: "@ganeshm",
    color: "#ffa116",
  },
];

export default function Contact() {
  return (
    <div className="contact-page">
      <section className="section contact-page__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Let's Talk</span>
            <h1>
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p>
              Whether you have an opportunity, a project idea, or just want to
              say hi — my inbox is open.
            </p>
          </div>

          <div className="contact-grid">
            {/* LEFT: info + socials + map */}
            <div className="contact-info">
              <motion.div
                className="card contact-info__card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3>Contact Information</h3>
                <p>
                  Fill in the form or reach out directly — I typically reply
                  within 24 hours.
                </p>

                <ul className="contact-info__list">
                  <li>
                    <div className="contact-info__icon">
                      <FiMail />
                    </div>
                    <div>
                      <span>Email</span>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </div>
                  </li>
                  <li>
                    <div className="contact-info__icon">
                      <FiPhone />
                    </div>
                    <div>
                      <span>Phone</span>
                      <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                    </div>
                  </li>
                  <li>
                    <div className="contact-info__icon">
                      <FiMapPin />
                    </div>
                    <div>
                      <span>Location</span>
                      <p>{profile.location}</p>
                    </div>
                  </li>
                </ul>
              </motion.div>

              {/* Social Cards */}
              <div className="contact-socials">
                {socialCards.map((s, i) => (
                  <motion.a
                    key={s.name}
                    href={s.url(profile)}
                    target="_blank"
                    rel="noreferrer"
                    className="card contact-social"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -4 }}
                    style={{ "--brand": s.color }}
                  >
                    <span className="contact-social__icon">{s.icon}</span>
                    <div>
                      <span className="contact-social__name">{s.name}</span>
                      <span className="contact-social__handle">{s.handle}</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
