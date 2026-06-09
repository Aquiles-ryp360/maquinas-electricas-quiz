import { useEffect, useMemo, useState } from "react";
import { studyGuide, totalStudySlides } from "../data/studyGuide";
import Formula from "./Formula";

const STORAGE_KEY = "electroquiz-studied-slides";

function getInitialStudied() {
  try {
    return new Set(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
}

export default function StudyGuide({ onBack, onStartQuiz }) {
  const [selectedAulaId, setSelectedAulaId] = useState(studyGuide[0].id);
  const [query, setQuery] = useState("");
  const [studied, setStudied] = useState(getInitialStudied);
  const selectedIndex = studyGuide.findIndex((aula) => aula.id === selectedAulaId);
  const selectedAula = studyGuide[selectedIndex];

  const filteredSlides = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    if (!normalizedQuery) return selectedAula.slides.map((item, index) => ({ item, index }));

    return selectedAula.slides
      .map((item, index) => ({ item, index }))
      .filter(({ item }) =>
        `${item.title} ${item.explanation} ${item.key}`
          .toLocaleLowerCase("es")
          .includes(normalizedQuery),
      );
  }, [query, selectedAula]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...studied]));
  }, [studied]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedAulaId]);

  const toggleStudied = (slideId) => {
    setStudied((current) => {
      const next = new Set(current);
      if (next.has(slideId)) next.delete(slideId);
      else next.add(slideId);
      return next;
    });
  };

  const goToAula = (index) => {
    const aula = studyGuide[index];
    if (!aula) return;
    setSelectedAulaId(aula.id);
    setQuery("");
  };

  const aulaStudied = selectedAula.slides.filter((_, index) =>
    studied.has(`${selectedAula.id}-${index + 1}`),
  ).length;

  return (
    <main className="study-screen">
      <header className="study-topbar">
        <button className="ghost-button" type="button" onClick={onBack}>
          ← Inicio
        </button>
        <div>
          <span>Progreso total</span>
          <strong>{studied.size} / {totalStudySlides}</strong>
        </div>
        <button className="study-quiz-button" type="button" onClick={onStartQuiz}>
          Ir a las preguntas →
        </button>
      </header>

      <div className="study-layout">
        <aside className="study-sidebar" aria-label="Aulas del curso">
          <div className="study-brand">
            <span aria-hidden="true">⚡</span>
            <div>
              <strong>Guía de estudio</strong>
              <small>303 diapositivas explicadas</small>
            </div>
          </div>

          <nav>
            {studyGuide.map((aula) => {
              const complete = aula.slides.every((_, index) =>
                studied.has(`${aula.id}-${index + 1}`),
              );
              return (
                <button
                  className={aula.id === selectedAulaId ? "active" : ""}
                  type="button"
                  key={aula.id}
                  onClick={() => goToAula(studyGuide.indexOf(aula))}
                >
                  <span>{aula.label}</span>
                  <small>{complete ? "✓" : aula.slides.length}</small>
                </button>
              );
            })}
          </nav>
        </aside>

        <section className="study-content">
          <div className="study-hero">
            <div>
              <p className="eyebrow">{selectedAula.label}</p>
              <h1>{selectedAula.title}</h1>
              <p>{selectedAula.overview}</p>
            </div>
            <div className="pdf-links">
              <a
                className="pdf-button"
                href={`${selectedAula.translatedPdf}#page=1`}
                target="_blank"
                rel="noreferrer"
              >
                Abrir PDF en español ↗
              </a>
              <a
                className="original-pdf-link"
                href={`${selectedAula.originalPdf}#page=1`}
                target="_blank"
                rel="noreferrer"
              >
                Ver original
              </a>
            </div>
          </div>

          <div className="study-tools">
            <label>
              <span className="sr-only">Buscar dentro del aula</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar concepto, fórmula o tema..."
              />
            </label>
            <div className="aula-progress">
              <div>
                <span>Avance del aula</span>
                <strong>{aulaStudied}/{selectedAula.slides.length}</strong>
              </div>
              <div className="aula-progress-track">
                <span style={{ width: `${(aulaStudied / selectedAula.slides.length) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="slide-list">
            {filteredSlides.map(({ item, index }) => {
              const slideNumber = index + 1;
              const slideId = `${selectedAula.id}-${slideNumber}`;
              const isStudied = studied.has(slideId);
              return (
                <article className={`study-slide ${isStudied ? "studied" : ""}`} key={slideId}>
                  <div className="slide-number">
                    <span>Diapo</span>
                    <strong>{String(slideNumber).padStart(2, "0")}</strong>
                  </div>
                  <div className="slide-explanation">
                    <h2>{item.title}</h2>
                    <p>{item.explanation}</p>
                    <Formula latex={item.formula} />
                    {item.key && (
                      <div className="key-concept">
                        <strong>Clave</strong>
                        <span>{item.key}</span>
                      </div>
                    )}
                    <div className="slide-actions">
                      <a
                        href={`${selectedAula.translatedPdf}#page=${slideNumber}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ver diapo traducida ↗
                      </a>
                      <button type="button" onClick={() => toggleStudied(slideId)}>
                        {isStudied ? "✓ Estudiada" : "Marcar como estudiada"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredSlides.length === 0 && (
            <div className="empty-search">
              No se encontraron coincidencias en {selectedAula.label}.
            </div>
          )}

          <footer className="study-pagination">
            <button
              type="button"
              disabled={selectedIndex === 0}
              onClick={() => goToAula(selectedIndex - 1)}
            >
              ← Aula anterior
            </button>
            {selectedIndex === studyGuide.length - 1 ? (
              <button className="finish-study-button" type="button" onClick={onStartQuiz}>
                Terminé: iniciar preguntas →
              </button>
            ) : (
              <button type="button" onClick={() => goToAula(selectedIndex + 1)}>
                Aula siguiente →
              </button>
            )}
          </footer>
        </section>
      </div>
    </main>
  );
}
