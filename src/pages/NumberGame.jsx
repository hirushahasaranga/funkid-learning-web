import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { mathSymbols, numbers } from "../data/kidGamesData";

const TOTAL_QUESTIONS = 10;

function createMathQuestion(level) {
  let first = Math.floor(Math.random() * 10) + 1;
  let second = Math.floor(Math.random() * 10) + 1;
  let operator = "+";

  if (level === "subtraction") {
    operator = "−";
    if (second > first) [first, second] = [second, first];
  }

  if (level === "mixed") {
    operator = Math.random() > 0.5 ? "+" : "−";
    if (operator === "−" && second > first) [first, second] = [second, first];
  }

  const answer = operator === "+" ? first + second : first - second;
  const options = new Set([answer]);
  while (options.size < 4) {
    const wrong = Math.max(0, answer + Math.floor(Math.random() * 7) - 3);
    options.add(wrong);
  }

  return {
    first,
    second,
    operator,
    answer,
    options: [...options].sort(() => Math.random() - 0.5),
  };
}

function NumberGame() {
  const [mode, setMode] = useState("learn");
  const [level, setLevel] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [question, setQuestion] = useState(() => createMathQuestion("addition"));

  const progress = useMemo(() => Math.round((questionNumber / TOTAL_QUESTIONS) * 100), [questionNumber]);

  const startQuiz = (selectedLevel) => {
    setLevel(selectedLevel);
    setMode("quiz");
    setQuestionNumber(1);
    setScore(0);
    setSelected(null);
    setQuestion(createMathQuestion(selectedLevel));
  };

  const chooseAnswer = (answer) => {
    if (selected !== null) return;
    setSelected(answer);
    if (answer === question.answer) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const nextQuestion = () => {
    if (questionNumber === TOTAL_QUESTIONS) {
      setQuestionNumber(TOTAL_QUESTIONS + 1);
      return;
    }
    setQuestionNumber((currentQuestionNumber) => currentQuestionNumber + 1);
    setSelected(null);
    setQuestion(createMathQuestion(level));
  };

  const restartQuiz = () => startQuiz(level || "addition");
  const isFinished = questionNumber > TOTAL_QUESTIONS;

  return (
    <div className="page-wrapper game-play-page">
      <div className="game-topbar">
        <Link to="/games" className="quiz-back">← Back to Games</Link>
        {mode === "quiz" && <div className="mini-score">⭐ Score: {score}</div>}
      </div>

      <div className="page-header">
        <h1 className="page-title">Number Game 🔢</h1>
        <p className="page-subtitle">Learn numbers, symbols, and practice easy math questions.</p>
      </div>

      {mode === "learn" && (
        <>
          <div className="tab-actions">
            <button className="btn btn--play" onClick={() => setMode("levels")}>▶ Start Math Quiz</button>
          </div>

          <section className="activity-card">
            <h2 className="activity-title">Numbers 1 to 10</h2>
            <div className="number-study-grid">
              {numbers.map((number) => (
                <div key={number.value} className="number-study-card">
                  <span className="number-study-card__value">{number.value}</span>
                  <span className="number-study-card__name">{number.name}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="activity-card">
            <h2 className="activity-title">Simple Math Symbols</h2>
            <div className="symbol-grid">
              {mathSymbols.map((symbol) => (
                <div key={symbol.symbol} className="symbol-card">
                  <span className="symbol-card__symbol">{symbol.symbol}</span>
                  <span className="symbol-card__name">{symbol.name}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {mode === "levels" && (
        <div className="level-grid">
          <button className="level-card level-card--blue" onClick={() => startQuiz("addition")}> 
            <span className="level-card__emoji">➕</span>
            <span className="level-card__title">Level 1: Addition</span>
            <span className="level-card__text">Practice questions like 1 + 1 and 5 + 6.</span>
          </button>
          <button className="level-card level-card--orange" onClick={() => startQuiz("subtraction")}> 
            <span className="level-card__emoji">➖</span>
            <span className="level-card__title">Level 2: Subtraction</span>
            <span className="level-card__text">Practice questions like 8 − 3 and 10 − 5.</span>
          </button>
          <button className="level-card level-card--purple" onClick={() => startQuiz("mixed")}> 
            <span className="level-card__emoji">🧮</span>
            <span className="level-card__title">Level 3: Mixed</span>
            <span className="level-card__text">Try addition and subtraction together.</span>
          </button>
        </div>
      )}

      {mode === "quiz" && isFinished && (
        <div className="game-result-card">
          <div className="game-result-card__emoji">🏆</div>
          <h2>Math Star!</h2>
          <p>You got <strong>{score}</strong> out of <strong>{TOTAL_QUESTIONS}</strong> questions correct.</p>
          <div className="game-actions">
            <button className="btn btn--play" onClick={restartQuiz}>🔁 Play Again</button>
            <button className="btn btn--secondary" onClick={() => setMode("levels")}>Choose Level</button>
          </div>
        </div>
      )}

      {mode === "quiz" && !isFinished && (
        <div className="activity-card math-quiz-card">
          <div className="activity-progress">
            <span>Question {questionNumber} / {TOTAL_QUESTIONS}</span>
            <span>{progress}%</span>
          </div>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <p className="game-instruction">Fill in the blank.</p>
          <div className="math-question">
            {question.first} {question.operator} {question.second} = <span>___</span>
          </div>

          <div className="answer-grid answer-grid--numbers">
            {question.options.map((option) => {
              const optionClass = selected !== null
                ? option === question.answer
                  ? "answer-btn answer-btn--correct"
                  : selected === option
                    ? "answer-btn answer-btn--wrong"
                    : "answer-btn answer-btn--muted"
                : "answer-btn";

              return (
                <button key={option} className={optionClass} onClick={() => chooseAnswer(option)}>
                  {option}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="feedback-box">
              {selected === question.answer ? "✅ Correct!" : `❌ The answer is ${question.answer}.`}
              <button className="btn btn--play" onClick={nextQuestion}>
                {questionNumber === TOTAL_QUESTIONS ? "See Result" : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NumberGame;
