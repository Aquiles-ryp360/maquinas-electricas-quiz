export default function StartScreen({ onStudy, onStart, totalQuestions, totalSlides, secondsPerQuestion }) {
  return (
    <main className="screen start-screen">
      <section className="hero-card">
        <div className="brand-mark" aria-hidden="true">
          <span>⚡</span>
        </div>
        <p className="eyebrow">Máquinas Eléctricas II</p>
        <h1>ElectroQuiz</h1>
        <p className="hero-copy">
          Estudia cada diapositiva con explicaciones en español y luego pon a
          prueba tus conocimientos con el cuestionario completo.
        </p>

        <div className="quiz-facts" aria-label="Características del cuestionario">
          <div>
            <strong>{totalSlides}</strong>
            <span>diapositivas guiadas</span>
          </div>
          <div>
            <strong>{totalQuestions}</strong>
            <span>preguntas</span>
          </div>
          <div>
            <strong>{secondsPerQuestion}s</strong>
            <span>por pregunta</span>
          </div>
        </div>

        <button className="primary-button" type="button" onClick={onStudy}>
          Empezar guía de estudio
          <span aria-hidden="true">→</span>
        </button>

        <button className="secondary-button" type="button" onClick={onStart}>
          Ir directamente al cuestionario
        </button>

        <p className="start-note">
          Tu avance de estudio se guarda en este navegador.
        </p>
      </section>
    </main>
  );
}
