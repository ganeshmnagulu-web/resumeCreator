import useScrollProgress from "../hooks/useScrollProgress.js";
import "./ProgressBar.css";

export default function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div className="progress-bar" aria-hidden="true">
      <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
    </div>
  );
}
