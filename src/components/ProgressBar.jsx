function ProgressBar({ label, percent, color, emoji }) {
  return (
    <div className="progress-item">
      <div className="progress-header">
        <span className="progress-label">
          {emoji} {label}
        </span>
        <span className="progress-percent">{percent}%</span>
      </div>
      <div className="progress-track">
        <div
          className={`progress-fill progress-fill--${color || "blue"}`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;
