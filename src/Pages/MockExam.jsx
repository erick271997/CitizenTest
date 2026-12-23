
import { useEffect, useState } from "react";
import questions from "../Data/questions";
import "../Stalyes/MockExam.css";

const EXAM_SIZE = 20;
const EXAM_TIME = 20 * 60;
const PASSING_SCORE = 12;

// Seleccionar preguntas aleatorias sin repetir
function shuffleQuestions() {
  const shuffled = [...questions];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, EXAM_SIZE);
}

function MockExam() {
const [examQuestions, setExamQuestions] = useState(() =>
  shuffleQuestions()
);  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const total = examQuestions.length;
  
  const question = examQuestions[currentQuestion];

  const correctAnswers = examQuestions.filter(
    (item) => answers[item.id] === item.answer
  ).length;

  const answered = Object.keys(answers).length;

  const canStart = questions.length >= EXAM_SIZE;

  // Temporizador
  useEffect(() => {
    if (!started || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished]);

  // Finalizar automáticamente cuando el tiempo llegue a cero
// Temporizador del examen
useEffect(() => {
  if (!started || finished) return;

  const timer = setInterval(() => {
    setTimeLeft((previous) => {
      if (previous <= 1) {
        setFinished(true);
        return 0;
      }

      return previous - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [started, finished]);

  // Formato del reloj
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Seleccionar respuesta
  const selectAnswer = (option) => {
    if (!question || answers[question.id] !== undefined) return;

    setAnswers((previous) => ({
      ...previous,
      [question.id]: option,
    }));
  };

  // Siguiente pregunta
  const nextQuestion = () => {
    if (currentQuestion < total - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      setFinished(true);
    }
  };

  // Reiniciar examen
  const restartExam = () => {
    setExamQuestions(shuffleQuestions());
    setCurrentQuestion(0);
    setAnswers({});
    setTimeLeft(EXAM_TIME);
    setFinished(false);
    setStarted(false);
  };

  // Pantalla de introducción
  if (!started) {
    return (
      <section className="mock-exam">
        <div className="mock-container">
          <div className="mock-intro">
            <span className="mock-label">
              CITIZENSHIP PREPARATION
            </span>

            <h1>Mock Citizenship Exam</h1>

            <p>
              Practice your knowledge with a simulated
              U.S. citizenship civics test.
            </p>

            <div className="mock-info-grid">
              <div>
                <strong>{questions.length}</strong>
                <span>Questions available</span>
              </div>

              <div>
                <strong>20 min</strong>
                <span>Practice time</span>
              </div>

              <div>
                <strong>12/20</strong>
                <span>Passing target</span>
              </div>
            </div>

            <p className="mock-notice">
              This is a practice simulation. Official USCIS
              test rules depend on your application date.
            </p>

            {!canStart && (
              <p className="mock-notice">
                You need at least 20 questions to start the exam.
                Current questions: {questions.length}.
              </p>
            )}

            <button
              className="mock-button"
              onClick={() => setStarted(true)}
              disabled={!canStart}
            >
              Start Exam
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Pantalla de resultados
  if (finished) {
    const passed = correctAnswers >= PASSING_SCORE;

    return (
      <section className="mock-exam">
        <div className="mock-container">
          <div className="mock-result">
            <div className="mock-result-icon">
              {passed ? "🎉" : "📚"}
            </div>

            <span className="mock-label">
              EXAM COMPLETED
            </span>

            <h2>
              {passed ? "Congratulations!" : "Keep Practicing!"}
            </h2>

            <p>
              {passed
                ? "You reached the practice passing target."
                : "You did not reach the practice passing target yet."}
            </p>

            <div className="mock-result-score">
              <strong>{correctAnswers}/{total}</strong>
              <span>Correct answers</span>
            </div>

            <div className="mock-result-details">
              <div>
                <strong>{answered}</strong>
                <span>Answered</span>
              </div>

              <div>
                <strong>{total - answered}</strong>
                <span>Unanswered</span>
              </div>
            </div>

            <button
              className="mock-button"
              onClick={restartExam}
            >
              Try Again
            </button>

            <button
              className="mock-secondary-button"
              onClick={() => {
                setFinished(false);
                setStarted(false);
              }}
            >
              Back to Exam Introduction
            </button>
          </div>

          <div className="mock-review">
            <h3>Answer Review</h3>

            {examQuestions.map((item, index) => {
              const userAnswer = answers[item.id];
              const correct = userAnswer === item.answer;

              return (
                <div className="mock-review-item" key={item.id}>
                  <span
                    className={
                      correct
                        ? "review-correct"
                        : "review-wrong"
                    }
                  >
                    {correct ? "✓" : "✕"}
                  </span>

                  <div>
                    <strong>
                      {index + 1}. {item.question}
                    </strong>

                    <p>
                      Your answer: {userAnswer ?? "Not answered"}
                    </p>

                    <p>
                      Correct answer: {item.answer}
                    </p>

                    <small>{item.explanation}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Pantalla del examen
  return (
    <section className="mock-exam">
      <div className="mock-container">
        <div className="mock-exam-header">
          <div>
            <span className="mock-label">MOCK EXAM</span>
            <h1>Citizenship Test</h1>
          </div>

          <div
            className={`mock-timer ${
              timeLeft < 60 ? "timer-warning" : ""
            }`}
          >
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>

        <div className="mock-progress">
          <div
            style={{
              width: `${((currentQuestion + 1) / total) * 100}%`,
            }}
          />
        </div>

        <div className="mock-question-info">
          <span>
            Question {currentQuestion + 1} of {total}
          </span>

          <span>{answered} answered</span>
        </div>

        <div className="mock-question-card">
          <span className="mock-question-category">
            {question.category}
          </span>

          <h2>{question.question}</h2>

          <div className="mock-options">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`mock-option ${
                  answers[question.id] === option ? "selected" : ""
                }`}
                onClick={() => selectAnswer(option)}
                disabled={answers[question.id] !== undefined}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>

          <div className="mock-navigation">
            <button
              className="mock-secondary-button"
              disabled={currentQuestion === 0}
              onClick={() =>
                setCurrentQuestion((previous) => previous - 1)
              }
            >
              Previous
            </button>

            <button
              className="mock-button"
              onClick={nextQuestion}
            >
              {currentQuestion === total - 1
                ? "Finish Exam"
                : "Next Question"}
            </button>
          </div>
        </div>

        <p className="mock-footer-note">
          Your answers are kept during this practice session.
        </p>
      </div>
    </section>
  );
}

export default MockExam;
