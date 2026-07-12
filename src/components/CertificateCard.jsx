import { motion } from "framer-motion";
import { FiExternalLink, FiAward, FiCalendar } from "react-icons/fi";
import "./CertificateCard.css";

export default function CertificateCard({ cert, index = 0 }) {
  return (
    <motion.article
      className="cert-card card card-glow"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 8) * 0.04 }}
    >
      <div className="cert-card__media">
        <img src={cert.image} alt={cert.name} loading="lazy" />
        <span className="cert-card__cat">{cert.category}</span>
      </div>
      <div className="cert-card__body">
        <h3>{cert.name}</h3>
        <p className="cert-card__issuer">
          <FiAward /> {cert.issuer}
        </p>
        <p className="cert-card__meta">
          <FiCalendar /> {cert.date}
        </p>
        <p className="cert-card__id mono">ID: {cert.credentialId}</p>
        <a
          href={cert.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm"
        >
          <FiExternalLink /> View Certificate
        </a>
      </div>
    </motion.article>
  );
}
