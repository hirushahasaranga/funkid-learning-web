function ScoreCard({ emoji, label, value, color }) {
  return (
    <div className={`score-card score-card--${color || "yellow"}`}>
      <div className="score-card__emoji">{emoji}</div>
      <div className="score-card__value">{value}</div>
      <div className="score-card__label">{label}</div>
    </div>
  );
}

export default ScoreCard;
