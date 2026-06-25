import { useState } from "react";

function QuizGame() {
  const questions = [
    {
      question: "What color is the sky?",
      options: ["Blue", "Red", "Green"],
      answer: "Blue",
    },
    {
      question: "How many legs does a cat have?",
      options: ["2", "4", "6"],
      answer: "4",
    },
    {
      question: "Which animal says Woof?",
      options: ["Cat", "Dog", "Cow"],
      answer: "Dog",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="page">
      <h1>Quiz Game ❓</h1>
      <p>Answer the questions and collect stars.</p>

      {!finished ? (
        <div className="quiz-box">
          <p>
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2>{questions[currentQuestion].question}</h2>

          <div className="quiz-options">
            {questions[currentQuestion].options.map((option) => (
              <button key={option} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="quiz-box">
          <h2>Well done! 🎉</h2>
          <p>
            Your score is {score} out of {questions.length}
          </p>

          <button className="primary-btn" onClick={restartGame}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}

export default QuizGame;