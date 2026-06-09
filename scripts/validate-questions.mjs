import { readFile } from "node:fs/promises";

const fileUrl = new URL("../src/data/questions.json", import.meta.url);
const questions = JSON.parse(await readFile(fileUrl, "utf8"));
const errors = [];
const validDifficulties = new Set(["fácil", "medio", "difícil"]);

if (questions.length !== 100) {
  errors.push(`Se esperaban 100 preguntas y se encontraron ${questions.length}.`);
}

const ids = new Set();
const normalizedQuestions = new Set();

questions.forEach((question, index) => {
  const label = `Pregunta ${index + 1}`;

  if (!Number.isInteger(question.id) || question.id < 1) errors.push(`${label}: id inválido.`);
  if (ids.has(question.id)) errors.push(`${label}: id duplicado (${question.id}).`);
  ids.add(question.id);

  if (!question.topic?.trim()) errors.push(`${label}: falta topic.`);
  if (!validDifficulties.has(question.difficulty)) errors.push(`${label}: dificultad inválida.`);
  if (!question.question?.trim()) errors.push(`${label}: falta el enunciado.`);
  if (!Array.isArray(question.options) || question.options.length !== 4) {
    errors.push(`${label}: debe tener exactamente 4 alternativas.`);
  } else if (new Set(question.options.map((option) => option.trim().toLowerCase())).size !== 4) {
    errors.push(`${label}: contiene alternativas duplicadas.`);
  }
  if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
    errors.push(`${label}: answer debe ser un índice entre 0 y 3.`);
  }
  if (!question.explanation?.trim()) errors.push(`${label}: falta explanation.`);
  if (!question.source?.trim()) errors.push(`${label}: falta source.`);
  if (question.source !== "general" && !Number.isInteger(question.slide)) {
    errors.push(`${label}: las preguntas de diapositivas deben indicar slide.`);
  }

  const normalized = question.question.toLowerCase().replace(/[^a-záéíóúüñ0-9]/g, "");
  if (normalizedQuestions.has(normalized)) errors.push(`${label}: enunciado duplicado.`);
  normalizedQuestions.add(normalized);
});

const generalCount = questions.filter((question) => question.source === "general").length;
const slideCount = questions.length - generalCount;

if (generalCount !== 15) errors.push(`Se esperaban 15 preguntas generales y hay ${generalCount}.`);
if (slideCount !== 85) errors.push(`Se esperaban 85 preguntas de diapositivas y hay ${slideCount}.`);

const expectedSources = Array.from({ length: 16 }, (_, index) => `aula${String(index + 2).padStart(2, "0")}`);
expectedSources.forEach((source) => {
  if (!questions.some((question) => question.source === source)) {
    errors.push(`No hay preguntas asociadas a ${source}.`);
  }
});

if (errors.length > 0) {
  console.error("Validación fallida:\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log(`Banco válido: ${questions.length} preguntas (${slideCount} de diapositivas y ${generalCount} generales).`);
