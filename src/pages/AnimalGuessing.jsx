import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { animals } from "../data/kidGamesData";

const TOTAL_ROUNDS = 8;

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function createAnimalQuestion() {
  const answer = animals[Math.floor(Math.random() * animals.length)];
  const wrong = shuffle(animals.filter((animal) => animal.name !== answer.name)).slice(0, 3);
  return {
    answer,
    options: shuffle([answer, ...wrong]),
  };
}

function AnimalGuessing() {
  const [level, setLevel] = useState(null);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [question, setQuestion] = useState(() => createAnimalQuestion());

  const progress = useMemo(() => Math.round((round / TOTAL_ROUNDS) * 100), [round]);

  const chooseAnswer = (animalName) => {
    if (selected) return;
    setSelected(animalName);
    if (animalName === question.answer.name) {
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
    setQuestion(createAnimalQuestion());
  };

  const restart = () => {
    setRound(1);
    setScore(0);
    setSelected(null);
    setQuestion(createAnimalQuestion());
  };

  const backToLevels = () => {
    setLevel(null);
    restart();
  };

  if (!level) {
    return (
      <div className="page-wrapper game-play-page">
        <div className="game-topbar">
          <Link to="/games" className="quiz-back">← Back to Games</Link>
        </div>

        <div className="page-header">
          <h1 className="page-title">Animal Guessing 🐾</h1>
          <p className="page-subtitle">Choose a level and guess the correct animal name.</p>
        </div>

        <div className="level-grid">
          <button className="level-card level-card--green" onClick={() => setLevel("picture")}> 
            <span className="level-card__emoji">🦁</span>
            <span className="level-card__title">Level 1: Picture Match</span>
            <span className="level-card__text">See a colorful animal picture and choose its name.</span>
          </button>

          <button className="level-card level-card--purple" onClick={() => setLevel("shadow")}> 
            <span className="level-card__emoji animal-shadow-preview">🐘</span>
            <span className="level-card__title">Level 2: Shadow Guess</span>
            <span className="level-card__text">Look at the animal shadow and guess the name.</span>
          </button>
        </div>
      </div>
    );
  }

  const isFinished = round > TOTAL_ROUNDS;

  return (
    <div className="page-wrapper game-play-page">
      <div className="game-topbar">
        <button className="quiz-back" onClick={backToLevels}>← Levels</button>
        <div className="mini-score">⭐ Score: {score}</div>
      </div>

      {isFinished ? (
        <div className="game-result-card">
          <div className="game-result-card__emoji">🎉</div>
          <h2>Great Job!</h2>
          <p>You got <strong>{score}</strong> out of <strong>{TOTAL_ROUNDS}</strong> animals correct.</p>
          <div className="game-actions">
            <button className="btn btn--play" onClick={restart}>🔁 Play Again</button>
            <button className="btn btn--secondary" onClick={backToLevels}>Choose Level</button>
          </div>
        </div>
      ) : (
        <div className="activity-card animal-game-card">
          <div className="activity-progress">
            <span>Round {round} / {TOTAL_ROUNDS}</span>
            <span>{progress}%</span>
          </div>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <p className="game-instruction">
            {level === "picture" ? "What animal is this?" : "Look at the shadow. Which animal is it?"}
          </p>

          <div className={level === "shadow" ? "animal-display animal-display--shadow" : "animal-display"}>
            {question.answer.emoji}
          </div>

          <p className="animal-clue">💡 Clue: {question.answer.clue}</p>

          <div className="answer-grid">
            {question.options.map((animal) => {
              const isCorrect = animal.name === question.answer.name;
              const isChosen = selected === animal.name;
              const optionClass = selected
                ? isCorrect
                  ? "answer-btn answer-btn--correct"
                  : isChosen
                    ? "answer-btn answer-btn--wrong"
                    : "answer-btn answer-btn--muted"
                : "answer-btn";

              return (
                <button key={animal.name} className={optionClass} onClick={() => chooseAnswer(animal.name)}>
                  {animal.name}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="feedback-box">
              {selected === question.answer.name ? "✅ Correct! Well done!" : `❌ Good try! It is ${question.answer.name}.`}
              <button className="btn btn--play" onClick={nextQuestion}>
                {round === TOTAL_ROUNDS ? "See Result" : "Next Animal →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AnimalGuessing;
