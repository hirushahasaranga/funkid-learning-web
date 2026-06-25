import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { colors } from "../data/kidGamesData";

const TOTAL_ROUNDS = 8;

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function createColorQuestion(level) {
  const answer = colors[Math.floor(Math.random() * colors.length)];
  const wrong = shuffle(colors.filter((color) => color.name !== answer.name)).slice(0, 3);
  return {
    answer,
    options: shuffle([answer, ...wrong]),
    level,
  };
}

function ColorGame() {
  const [mode, setMode] = useState("study");
  const [level, setLevel] = useState(null);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [question, setQuestion] = useState(() => createColorQuestion("nameToColor"));

  const progress = useMemo(() => Math.round((round / TOTAL_ROUNDS) * 100), [round]);

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setMode("play");
    setRound(1);
    setScore(0);
    setSelected(null);
    setQuestion(createColorQuestion(selectedLevel));
  };

  const chooseAnswer = (colorName) => {
    if (selected) return;
    setSelected(colorName);
    if (colorName === question.answer.name) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const nextQuestion = () => {
    if (round === TOTAL_ROUNDS) {
      setRound(TOTAL_ROUNDS + 1);
      return;
    }
    setRound((currentRound) => currentRound + 1);
    setSelected(null);
    setQuestion(createColorQuestion(level));
  };

  const isFinished = round > TOTAL_ROUNDS;

  return (
    <div className="page-wrapper game-play-page">
      <div className="game-topbar">
        <Link to="/games" className="quiz-back">← Back to Games</Link>
        {mode === "play" && <div className="mini-score">⭐ Score: {score}</div>}
      </div>

      <div className="page-header">
        <h1 className="page-title">Color Game 🎨</h1>
        <p className="page-subtitle">Study colors first, then play color matching games.</p>
      </div>

      <div className="tab-actions">
        <button className={mode === "study" ? "tab-btn tab-btn--active" : "tab-btn"} onClick={() => setMode("study")}>📚 Study Colors</button>
        <button className={mode === "levels" || mode === "play" ? "tab-btn tab-btn--active" : "tab-btn"} onClick={() => setMode("levels")}>🎮 Play with Colors</button>
      </div>

      {mode === "study" && (
        <section className="activity-card">
          <h2 className="activity-title">Color Names</h2>
          <div className="color-study-grid">
            {colors.map((color) => (
              <div key={color.name} className="color-study-card">
                <span className="color-dot" style={{ backgroundColor: color.hex }} />
                <span>{color.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {mode === "levels" && (
        <div className="level-grid">
          <button className="level-card level-card--pink" onClick={() => startGame("nameToColor")}> 
            <span className="level-card__emoji">🌈</span>
            <span className="level-card__title">Level 1: Pick the Color</span>
            <span className="level-card__text">Read the color name and select the matching color.</span>
          </button>

          <button className="level-card level-card--green" onClick={() => startGame("colorToName")}> 
            <span className="level-card__emoji">🖍️</span>
            <span className="level-card__title">Level 2: Fill the Blank</span>
            <span className="level-card__text">Look at the color and choose the correct name.</span>
          </button>
        </div>
      )}

      {mode === "play" && isFinished && (
        <div className="game-result-card">
          <div className="game-result-card__emoji">🎨</div>
          <h2>Color Champion!</h2>
          <p>You got <strong>{score}</strong> out of <strong>{TOTAL_ROUNDS}</strong> colors correct.</p>
          <div className="game-actions">
            <button className="btn btn--play" onClick={() => startGame(level)}>🔁 Play Again</button>
            <button className="btn btn--secondary" onClick={() => setMode("levels")}>Choose Level</button>
          </div>
        </div>
      )}

      {mode === "play" && !isFinished && (
        <div className="activity-card color-play-card">
          <div className="activity-progress">
            <span>Round {round} / {TOTAL_ROUNDS}</span>
            <span>{progress}%</span>
          </div>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {level === "nameToColor" ? (
            <>
              <p className="game-instruction">Choose this color:</p>
              <div className="color-name-big">{question.answer.name}</div>
              <div className="color-option-grid">
                {question.options.map((color) => {
                  const optionClass = selected
                    ? color.name === question.answer.name
                      ? "color-choice color-choice--correct"
                      : selected === color.name
                        ? "color-choice color-choice--wrong"
                        : "color-choice color-choice--muted"
                    : "color-choice";

                  return (
                    <button
                      key={color.name}
                      className={optionClass}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                      onClick={() => chooseAnswer(color.name)}
                    />
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <p className="game-instruction">This color is ___.</p>
              <div className="big-color-box" style={{ backgroundColor: question.answer.hex }} />
              <div className="answer-grid">
                {question.options.map((color) => {
                  const optionClass = selected
                    ? color.name === question.answer.name
                      ? "answer-btn answer-btn--correct"
                      : selected === color.name
                        ? "answer-btn answer-btn--wrong"
                        : "answer-btn answer-btn--muted"
                    : "answer-btn";

                  return (
                    <button key={color.name} className={optionClass} onClick={() => chooseAnswer(color.name)}>
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {selected && (
            <div className="feedback-box">
              {selected === question.answer.name ? "✅ Correct!" : `❌ It is ${question.answer.name}.`}
              <button className="btn btn--play" onClick={nextQuestion}>
                {round === TOTAL_ROUNDS ? "See Result" : "Next Color →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ColorGame;
