import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaHackerrank,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiArrowUp, FiHeart } from "react-icons/fi";
import profile from "../data/profile.js";
import "./Footer.css";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">G</span>
              <div>
                <h4>{profile.name}</h4>
                <p className="mono">{profile.title}</p>
              </div>
            </div>
            <p className="footer__tagline">
              Building thoughtful software with the eye of a visual artist. Open
              to full-time developer opportunities.
            </p>
          </div>

          <div className="footer__col">
            <h5>Quick Links</h5>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h5>Contact</h5>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>Social</h5>
            <div className="footer__socials">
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
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with{" "}
            <FiHeart className="footer__heart" /> React + Framer Motion.
          </p>
          <button
            className="footer__top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
