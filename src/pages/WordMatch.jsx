import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { wordQuestions } from "../data/kidGamesData";

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function createQuestionList() {
  return shuffle(wordQuestions);
}

function WordMatch() {
  const [questions, setQuestions] = useState(() => createQuestionList());
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const currentQuestion = questions[index];
  const progress = useMemo(() => Math.round(((index + 1) / questions.length) * 100), [index, questions.length]);
  const isFinished = index >= questions.length;

  const chooseAnswer = (word) => {
    if (selected) return;
    setSelected(word);
    if (word === currentQuestion.answer) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setIndex((currentIndex) => currentIndex + 1);
  };

  const restart = () => {
    setQuestions(createQuestionList());
    setIndex(0);
    setScore(0);
    setSelected(null);
  };

  return (
    <div className="page-wrapper game-play-page">
      <div className="game-topbar">
        <Link to="/games" className="quiz-back">← Back to Games</Link>
        <div className="mini-score">⭐ Score: {score}</div>
      </div>

      <div className="page-header">
        <h1 className="page-title">Word Match 🔡</h1>
        <p className="page-subtitle">Read the sentence and choose the perfect word for the blank.</p>
      </div>

      {isFinished ? (
        <div className="game-result-card">
          <div className="game-result-card__emoji">📚</div>
          <h2>Word Wizard!</h2>
          <p>You got <strong>{score}</strong> out of <strong>{questions.length}</strong> sentences correct.</p>
          <button className="btn btn--play" onClick={restart}>🔁 Play Again</button>
        </div>
      ) : (
        <div className="activity-card word-card">
          <div className="activity-progress">
            <span>Sentence {index + 1} / {questions.length}</span>
            <span>{progress}%</span>
          </div>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="word-emoji">{currentQuestion.emoji}</div>
          <p className="sentence-box">{currentQuestion.sentence}</p>

          <div className="answer-grid">
            {currentQuestion.options.map((word) => {
              const optionClass = selected
                ? word === currentQuestion.answer
                  ? "answer-btn answer-btn--correct"
                  : selected === word
                    ? "answer-btn answer-btn--wrong"
                    : "answer-btn answer-btn--muted"
                : "answer-btn";

              return (
                <button key={word} className={optionClass} onClick={() => chooseAnswer(word)}>
                  {word}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="feedback-box">
              {selected === currentQuestion.answer ? "✅ Correct sentence!" : `❌ The correct word is ${currentQuestion.answer}.`}
              <button className="btn btn--play" onClick={nextQuestion}>
                {index === questions.length - 1 ? "See Result" : "Next Sentence →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default WordMatch;
