import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { memoryItems } from "../data/kidGamesData";

function createDeck() {
  return [...memoryItems, ...memoryItems]
    .map((item, index) => ({ ...item, cardId: `${item.id}-${index}` }))
    .sort(() => Math.random() - 0.5);
}

function MemoryCards() {
  const [deck, setDeck] = useState(() => createDeck());
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isComplete = useMemo(() => matchedIds.length === memoryItems.length, [matchedIds]);

  useEffect(() => {
    if (flippedCards.length !== 2) return;

    setLocked(true);
    setMoves((currentMoves) => currentMoves + 1);
    const [firstCard, secondCard] = flippedCards;

    if (firstCard.id === secondCard.id) {
      setMatchedIds((currentIds) => [...currentIds, firstCard.id]);
      setFlippedCards([]);
      setLocked(false);
      return;
    }

    const timer = setTimeout(() => {
      setFlippedCards([]);
      setLocked(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [flippedCards]);

  const flipCard = (card) => {
    if (locked) return;
    if (matchedIds.includes(card.id)) return;
    if (flippedCards.some((flippedCard) => flippedCard.cardId === card.cardId)) return;
    if (flippedCards.length === 2) return;
    setFlippedCards((currentCards) => [...currentCards, card]);
  };

  const restart = () => {
    setDeck(createDeck());
    setFlippedCards([]);
    setMatchedIds([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="page-wrapper game-play-page">
      <div className="game-topbar">
        <Link to="/games" className="quiz-back">← Back to Games</Link>
        <div className="mini-score">🧠 Moves: {moves}</div>
      </div>

      <div className="page-header">
        <h1 className="page-title">Memory Cards 🧠</h1>
        <p className="page-subtitle">Flip two cards and find all matching pairs.</p>
      </div>

      {isComplete && (
        <div className="game-result-card game-result-card--small">
          <div className="game-result-card__emoji">🎉</div>
          <h2>You matched all cards!</h2>
          <p>You completed the game in <strong>{moves}</strong> moves.</p>
          <button className="btn btn--play" onClick={restart}>🔁 Play Again</button>
        </div>
      )}

      <div className="memory-board">
        {deck.map((card) => {
          const isFlipped = flippedCards.some((flippedCard) => flippedCard.cardId === card.cardId);
          const isMatched = matchedIds.includes(card.id);
          const cardClass = isFlipped || isMatched ? "memory-card memory-card--flipped" : "memory-card";

          return (
            <button key={card.cardId} className={cardClass} onClick={() => flipCard(card)}>
              <span className="memory-card__front">?</span>
              <span className="memory-card__back">
                <span>{card.emoji}</span>
                <small>{card.name}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="tab-actions">
        <button className="btn btn--secondary" onClick={restart}>Shuffle Cards</button>
      </div>
    </div>
  );
}

export default MemoryCards;
