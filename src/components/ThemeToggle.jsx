import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import "./ThemeToggle.css";

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="theme-toggle__icon"
      >
        {isDark ? <FiSun /> : <FiMoon />}
      </motion.span>
    </button>
  );
}
