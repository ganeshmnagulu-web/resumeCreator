import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiHome } from "react-icons/fi";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="container notfound__inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="notfound__code gradient-text">404</div>
          <h1>Lost in the void.</h1>
          <p>
            The page you're looking for doesn't exist — or has been moved.
            Let's get you back on track.
          </p>
          <div className="notfound__actions">
            <Link to="/" className="btn btn-primary">
              <FiHome /> Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn btn-outline"
            >
              <FiArrowLeft /> Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
