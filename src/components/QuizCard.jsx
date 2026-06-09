const optionMeta = [
  { symbol: "▲", className: "option-red" },
  { symbol: "◆", className: "option-blue" },
  { symbol: "●", className: "option-yellow" },
  { symbol: "■", className: "option-green" },
];

export default function QuizCard({
  question,
  current,
  total,
  score,
  seconds,
  secondsPerQuestion,
  selectedAnswer,
  onAnswer,
  onNext,
}) {
  const answered = selectedAnswer !== null;
  const timedOut = selectedAnswer === -1;
  const isCorrect = selectedAnswer === question.answer;
  const timerPercent = (seconds / secondsPerQuestion) * 100;

  return (
    <main className="screen quiz-screen">
      <header className="quiz-header">
        <div className="progress-copy">
          <span>Pregunta</span>
          <strong>{current} / {total}</strong>
        </div>
        <div className="header-score">
          <span>Puntos</span>
          <strong>{score.toLocaleString("es-PE")}</strong>
        </div>
      </header>

      <div className="progress-track" aria-hidden="true">
        <div style={{ width: `${(current / total) * 100}%` }} />
      </div>

      <section className="question-panel">
        <div className="question-meta">
          <span>{question.topic}</span>
          <span className={`difficulty difficulty-${question.difficulty}`}>
            {question.difficulty}
          </span>
        </div>

        <div className="question-row">
          <div
            className={`timer ${seconds <= 5 && !answered ? "timer-danger" : ""}`}
            aria-label={`${seconds} segundos restantes`}
          >
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle className="timer-bg" cx="22" cy="22" r="18" />
              <circle
                className="timer-value"
                cx="22"
                cy="22"
                r="18"
                pathLength="100"
                style={{ strokeDashoffset: 100 - timerPercent }}
              />
            </svg>
            <strong>{seconds}</strong>
          </div>
          <h2>{question.question}</h2>
        </div>
      </section>

      <section className="options-grid" aria-label="Alternativas">
        {question.options.map((option, index) => {
          const correct = index === question.answer;
          const selected = index === selectedAnswer;
          let stateClass = "";

          if (answered && correct) stateClass = "option-correct";
          if (answered && selected && !correct) stateClass = "option-wrong";
          if (answered && !correct && !selected) stateClass = "option-muted";

          return (
            <button
              className={`option-button ${optionMeta[index].className} ${stateClass}`}
              type="button"
              key={option}
              disabled={answered}
              onClick={() => onAnswer(index)}
            >
              <span className="option-symbol" aria-hidden="true">
                {optionMeta[index].symbol}
              </span>
              <span>{option}</span>
              {answered && correct && <span className="answer-icon">✓</span>}
              {answered && selected && !correct && <span className="answer-icon">×</span>}
            </button>
          );
        })}
      </section>

      {answered && (
        <section className={`feedback-card ${isCorrect ? "feedback-correct" : "feedback-wrong"}`}>
          <div>
            <strong>
              {timedOut ? "Tiempo agotado" : isCorrect ? "¡Correcto!" : "Respuesta incorrecta"}
            </strong>
            <p>{question.explanation}</p>
            <small>
              Fuente: {question.source === "general" ? "cultura general" : question.source}
              {question.slide ? `, diapositiva ${question.slide}` : ""}
            </small>
          </div>
          <button className="next-button" type="button" onClick={onNext} autoFocus>
            {current === total ? "Ver resultado" : "Siguiente"}
            <span aria-hidden="true">→</span>
          </button>
        </section>
      )}
    </main>
  );
}
