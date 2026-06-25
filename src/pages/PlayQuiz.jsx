import { useState } from "react";
import { Link } from "react-router-dom";
import quizQuestions from "../data/quizQuestions";

function PlayQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[current];
  const total = quizQuestions.length;

  const handleAnswer = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === question.answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < total) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setFinished(false);
  };

  const getResultEmoji = () => {
    const pct = score / total;
    if (pct === 1) return "🏆";
    if (pct >= 0.7) return "⭐";
    if (pct >= 0.4) return "👍";
    return "💪";
  };

  const getResultMsg = () => {
    const pct = score / total;
    if (pct === 1) return "PERFECT SCORE! You're a superstar!";
    if (pct >= 0.7) return "Awesome job! You did great!";
    if (pct >= 0.4) return "Good try! Keep practising!";
    return "Don't give up! Try again!";
  };

  if (finished) {
    return (
      <div className="page-wrapper">
        <div className="quiz-result">
          <div className="result-emoji">{getResultEmoji()}</div>
          <h2 className="result-title">Quiz Done! 🎉</h2>
          <p className="result-msg">{getResultMsg()}</p>
          <div className="result-score">
            <span className="result-score__num">{score}</span>
            <span className="result-score__denom">/ {total}</span>
          </div>
          <div className="result-stars">
            {Array.from({ length: total }).map((_, i) => (
              <span key={i} className={i < score ? "star star--on" : "star star--off"}>⭐</span>
            ))}
          </div>
          <div className="result-buttons">
            <button className="btn btn--primary btn--lg" onClick={handleRestart}>
              🔄 Try Again
            </button>
            <Link to="/games">
              <button className="btn btn--secondary btn--lg">🎮 Back to Games</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="quiz-header">
        <Link to="/games" className="quiz-back">← Back</Link>
        <div className="quiz-score-live">⭐ Score: {score}</div>
      </div>

      {/* Progress Bar */}
      <div className="quiz-progress">
        <div className="quiz-progress__track">
          <div
            className="quiz-progress__fill"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>
        <span className="quiz-progress__label">
          Question {current + 1} of {total}
        </span>
      </div>

      {/* Question Card */}
      <div className="quiz-card">
        <div className="quiz-card__category">
          {question.emoji} {question.category}
        </div>
        <h2 className="quiz-card__question">{question.question}</h2>

        <div className="quiz-options">
          {question.options.map((option) => {
            let cls = "quiz-option";
            if (answered) {
              if (option === question.answer) cls += " quiz-option--correct";
              else if (option === selected) cls += " quiz-option--wrong";
              else cls += " quiz-option--faded";
            }
            return (
              <button
                key={option}
                className={cls}
                onClick={() => handleAnswer(option)}
                disabled={answered}
              >
                {option}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`quiz-feedback ${selected === question.answer ? "quiz-feedback--correct" : "quiz-feedback--wrong"}`}>
            {selected === question.answer
              ? "🎉 Amazing! That's correct!"
              : `❌ Oops! The answer was: ${question.answer}`}
          </div>
        )}

        {answered && (
          <button className="btn btn--primary btn--lg quiz-next" onClick={handleNext}>
            {current + 1 < total ? "Next Question →" : "See Results 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}

export default PlayQuiz;
