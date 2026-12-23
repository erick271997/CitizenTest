import { useState } from "react";
import questions, { pickRandomQuestions } from "../Data/questions";
import { auth } from "../Cofig/Config";
import { saveAnswer } from "../Services/progressService";
import "../Stalyes/Practice.css";

const TOTAL_QUESTIONS = 20;

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildSessionQuestions() {
  return pickRandomQuestions(questions, TOTAL_QUESTIONS).map((item) => ({
    ...item,
    shuffledOptions: shuffleArray(item.options),
  }));
}

function Practice() {
  const [sessionQuestions, setSessionQuestions] = useState(buildSessionQuestions);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const question = sessionQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / sessionQuestions.length) * 100;

  const handleAnswer = async (option) => {
    if (selectedAnswer) return;

    setSelectedAnswer(option);
    setSaveError("");

    const isCorrect = option === question.answer;

    if (isCorrect) {
      setScore((previousScore) => previousScore + 1);
    }

    // Guardar el progreso solo si el estudiante inició sesión.
    const user = auth.currentUser;

    if (user) {
      setSaving(true);

      try {
        await saveAnswer(user.uid, isCorrect);
      } catch (error) {
        console.error("Error saving progress:", error);
        setSaveError(
          "Your answer could not be saved. Please check your connection."
        );
      } finally {
        setSaving(false);
      }
    }
  };

  const handleNext = () => {
    if (currentQuestion < sessionQuestions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer("");
      setSaveError("");
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setSessionQuestions(buildSessionQuestions());
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setFinished(false);
    setSaveError("");
    setSaving(false);
  };

  if (finished) {
    const percentage = Math.round((score / sessionQuestions.length) * 100);

    return (
      <section className="practice-section" id="practice">
        <div className="practice-container">
          <div className="result-card">
            <div className="result-icon">
              {percentage >= 70 ? "🎉" : "📚"}
            </div>

            <span className="practice-label">PRACTICE RESULTS</span>

            <h2>
              {percentage >= 70 ? "Great job!" : "Keep practicing!"}
            </h2>

            <p className="result-message">
              You have completed this practice session.
            </p>

            <div className="result-score">
              <strong>{score}/{sessionQuestions.length}</strong>
              <span>Correct answers</span>
            </div>

            <div className="result-progress">
              <div
                className="result-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="result-percentage">
              Your score: {percentage}%
            </p>

            <button
              className="practice-primary-button"
              onClick={restartQuiz}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="practice-section" id="practice">
      <div className="practice-container">
        <div className="practice-heading">
          <span className="practice-label">
            CITIZENSHIP PREPARATION
          </span>

          <h1>Practice Questions</h1>

          <p>
            Test your knowledge and prepare for your U.S.
            citizenship civics test.
          </p>
        </div>

        <div className="practice-card">
          <div className="practice-top">
            <span className="question-category">
              {question.category}
            </span>

            <span className="question-counter">
              Question {currentQuestion + 1} of {sessionQuestions.length}
            </span>
          </div>

          <div className="practice-progress">
            <div
              className="practice-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <h2 className="question-title">
            {question.question}
          </h2>

          <div className="answer-options">
            {question.shuffledOptions.map((option, index) => {
              const isCorrect = option === question.answer;
              const isSelected = option === selectedAnswer;

              let optionClass = "";

              if (selectedAnswer && isCorrect) {
                optionClass = "correct";
              } else if (isSelected && !isCorrect) {
                optionClass = "incorrect";
              }

              return (
                <button
                  key={option}
                  className={`answer-option ${optionClass}`}
                  onClick={() => handleAnswer(option)}
                  disabled={Boolean(selectedAnswer)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span>{option}</span>

                  {selectedAnswer && isCorrect && (
                    <span className="answer-icon">✓</span>
                  )}

                  {isSelected && !isCorrect && (
                    <span className="answer-icon">✕</span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedAnswer && (
            <div
              className={`answer-feedback ${
                selectedAnswer === question.answer
                  ? "feedback-correct"
                  : "feedback-incorrect"
              }`}
            >
              <h3>
                {selectedAnswer === question.answer
                  ? "Correct answer!"
                  : "Incorrect answer"}
              </h3>

              <p>{question.explanation}</p>

              {selectedAnswer !== question.answer && (
                <p>
                  <strong>Correct answer: </strong>
                  {question.answer}
                </p>
              )}
            </div>
          )}

          {saving && (
            <p className="save-status">
              Saving your progress...
            </p>
          )}

          {saveError && (
            <p className="save-status">
              {saveError}
            </p>
          )}

          <div className="practice-bottom">
            <span className="score-counter">
              Score: {score} / {sessionQuestions.length}
            </span>

            <button
              className="practice-primary-button"
              onClick={handleNext}
              disabled={!selectedAnswer || saving}
            >
              {currentQuestion === sessionQuestions.length - 1
                ? "See Results"
                : "Next Question"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Practice;