import { Link } from "react-router-dom";

function GameCard({ emoji, title, description, link, comingSoon, color }) {
  return (
    <div className={`game-card game-card--${color || "blue"}`}>
      <div className="game-card__emoji">{emoji}</div>
      <h3 className="game-card__title">{title}</h3>
      <p className="game-card__desc">{description}</p>
      {comingSoon ? (
        <button className="btn btn--soon" disabled>
          🔜 Coming Soon
        </button>
      ) : (
        <Link to={link}>
          <button className="btn btn--play">▶ Play Now!</button>
        </Link>
      )}
    </div>
  );
}

export default GameCard;
