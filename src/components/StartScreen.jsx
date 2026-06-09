export default function StartScreen({ onStart, totalQuestions, secondsPerQuestion }) {
  return (
    <main className="screen start-screen">
      <section className="hero-card">
        <div className="brand-mark" aria-hidden="true">
          <span>⚡</span>
        </div>
        <p className="eyebrow">Máquinas Eléctricas II</p>
        <h1>ElectroQuiz</h1>
        <p className="hero-copy">
          Pon a prueba tus conocimientos de máquinas de corriente continua,
          máquinas síncronas, control, potencia y estabilidad.
        </p>

        <div className="quiz-facts" aria-label="Características del cuestionario">
          <div>
            <strong>{totalQuestions}</strong>
            <span>preguntas</span>
          </div>
          <div>
            <strong>4</strong>
            <span>alternativas</span>
          </div>
          <div>
            <strong>{secondsPerQuestion}s</strong>
            <span>por pregunta</span>
          </div>
        </div>

        <button className="primary-button" type="button" onClick={onStart}>
          Iniciar cuestionario
          <span aria-hidden="true">→</span>
        </button>

        <p className="start-note">
          Las preguntas y alternativas cambian de orden en cada intento.
        </p>
      </section>
    </main>
  );
}
