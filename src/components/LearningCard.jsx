function LearningCard({ emoji, title, description, color, items }) {
  return (
    <div className={`learn-card learn-card--${color || "purple"}`}>
      <div className="learn-card__icon">{emoji}</div>
      <h3 className="learn-card__title">{title}</h3>
      <p className="learn-card__desc">{description}</p>
      {items && (
        <div className="learn-card__items">
          {items.map((item, i) => (
            <span key={i} className="learn-card__badge">
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default LearningCard;
