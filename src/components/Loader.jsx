import { motion } from "framer-motion";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader">
      <motion.div
        className="loader__logo"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="loader__logo-mark">G</span>
      </motion.div>
      <motion.div
        className="loader__bar"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      <motion.p
        className="loader__text"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Loading portfolio<span className="loader__dots">...</span>
      </motion.p>
    </div>
  );
}
