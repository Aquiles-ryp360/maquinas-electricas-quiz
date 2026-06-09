import { access } from "node:fs/promises";
import katex from "katex";
import { studyGuide, totalStudySlides } from "../src/data/studyGuide.js";

const expectedSlides = {
  aula02: 10,
  aula03: 23,
  aula04: 26,
  aula05: 16,
  aula06: 14,
  aula07: 14,
  aula08: 12,
  aula09: 22,
  aula10: 19,
  aula11: 45,
  aula12: 14,
  aula13: 15,
  aula14: 17,
  aula15: 14,
  aula16: 9,
  aula17: 33,
};

const errors = [];

if (studyGuide.length !== 16) errors.push(`Se esperaban 16 aulas y hay ${studyGuide.length}.`);
if (totalStudySlides !== 303) errors.push(`Se esperaban 303 diapositivas y hay ${totalStudySlides}.`);

for (const aula of studyGuide) {
  if (aula.slides.length !== expectedSlides[aula.id]) {
    errors.push(`${aula.id}: se esperaban ${expectedSlides[aula.id]} diapositivas y hay ${aula.slides.length}.`);
  }

  aula.slides.forEach((slide, index) => {
    if (!slide.title.trim()) errors.push(`${aula.id} diapositiva ${index + 1}: falta título.`);
    if (slide.explanation.trim().length < 45) {
      errors.push(`${aula.id} diapositiva ${index + 1}: explicación demasiado corta.`);
    }
  });

  try {
    await access(new URL(`../public/pdfs/${aula.id}.pdf`, import.meta.url));
  } catch {
    errors.push(`${aula.id}: no se encontró el PDF público.`);
  }

  try {
    await access(new URL(`../public/pdfs-es/${aula.id}-es.pdf`, import.meta.url));
  } catch {
    errors.push(`${aula.id}: no se encontró el PDF traducido y rediseñado.`);
  }
}

const formulas = studyGuide.flatMap((aula) => aula.slides.map((item) => item.formula)).filter(Boolean);
if (formulas.length < 35) errors.push(`Se esperaban al menos 35 fórmulas LaTeX y hay ${formulas.length}.`);

formulas.forEach((formula, index) => {
  try {
    katex.renderToString(formula, { throwOnError: true, strict: false });
  } catch (error) {
    errors.push(`Fórmula LaTeX ${index + 1} inválida: ${error.message}`);
  }
});

if (errors.length) {
  console.error("Validación de guía fallida:\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log(`Guía válida: ${studyGuide.length} aulas, ${totalStudySlides} diapositivas y ${formulas.length} fórmulas LaTeX.`);
