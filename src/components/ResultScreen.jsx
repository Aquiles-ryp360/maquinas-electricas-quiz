function getResultMessage(percentage) {
  if (percentage >= 90) return "Dominio sobresaliente";
  if (percentage >= 75) return "Muy buen dominio";
  if (percentage >= 60) return "Base sólida";
  if (percentage >= 40) return "Sigue reforzando conceptos";
  return "Conviene repasar las diapositivas";
}

export default function ResultScreen({ score, correctAnswers, totalQuestions, onRestart, onStudy }) {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <main className="screen result-screen">
      <section className="result-card">
        <p className="eyebrow">Cuestionario completado</p>
        <h1>{getResultMessage(percentage)}</h1>

        <div className="result-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="result-ring-bg" cx="60" cy="60" r="52" />
            <circle
              className="result-ring-value"
              cx="60"
              cy="60"
              r="52"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: dashOffset,
              }}
            />
          </svg>
          <div>
            <strong>{percentage}%</strong>
            <span>aciertos</span>
          </div>
        </div>

        <div className="result-stats">
          <div>
            <span>Respuestas correctas</span>
            <strong>{correctAnswers} / {totalQuestions}</strong>
          </div>
          <div>
            <span>Puntuación final</span>
            <strong>{score.toLocaleString("es-PE")}</strong>
          </div>
        </div>

        <button className="primary-button" type="button" onClick={onRestart}>
          Jugar de nuevo
          <span aria-hidden="true">↻</span>
        </button>
        <button className="secondary-button" type="button" onClick={onStudy}>
          Volver a la guía de estudio
        </button>
      </section>
    </main>
  );
}
