import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import CertificateCard from "../components/CertificateCard.jsx";
import certificates, {
  certificateCategories,
} from "../data/certificates.js";
import "./Certificates.css";

export default function Certificates() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return certificates;
    return certificates.filter((c) => c.category === filter);
  }, [filter]);

  return (
    <div className="cert-page">
      <section className="section cert-page__hero">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Recognition</span>
            <h1>
              Certificates & <span className="gradient-text">Credentials</span>
            </h1>
            <p>
              Every certificate below is verified and linked to its source.
              Categorised for quick browsing.
            </p>
          </div>

          <div className="cert-filter">
            {certificateCategories.map((c) => (
              <button
                key={c}
                className={
                  "cert-filter__btn" +
                  (filter === c ? " cert-filter__btn--active" : "")
                }
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="cert-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((c, i) => (
                <CertificateCard key={c.id} cert={c} index={i} />
              ))}
            </AnimatePresence>

            {/* Future certificate placeholder */}
            <motion.div
              layout
              className="card cert-placeholder"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <FiPlus />
              <h3>More coming soon</h3>
              <p>New certifications land here as I complete them.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
