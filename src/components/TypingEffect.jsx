import { useEffect, useState } from "react";
import "./TypingEffect.css";

/**
 * Typing / deleting animated text.
 * @param {string[]} words - words to cycle through
 * @param {number} typeSpeed - ms per character while typing
 * @param {number} deleteSpeed - ms per character while deleting
 * @param {number} pause - ms to pause when a word is fully typed
 */
export default function TypingEffect({
  words = [],
  typeSpeed = 90,
  deleteSpeed = 45,
  pause = 1500,
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[index % words.length];

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? deleteSpeed : typeSpeed
    );
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, words, pause, typeSpeed, deleteSpeed]);

  return (
    <span className={`typing ${className}`}>
      <span className="typing__text gradient-text">
        {(words[index % words.length] || "").substring(0, subIndex)}
      </span>
      <span className="typing__cursor">|</span>
    </span>
  );
}
