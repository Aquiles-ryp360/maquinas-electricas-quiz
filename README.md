# ElectroQuiz: Máquinas Eléctricas II

Aplicación web responsive con una guía de estudio detallada y un cuestionario tipo Kahoot sobre máquinas de corriente continua y máquinas síncronas. El contenido se construyó a partir de los 16 PDF `aula02` a `aula17` disponibles en la raíz del proyecto.

## Contenido

- Guía en español de las 303 diapositivas, organizada por aula.
- 16 PDF traducidos y rediseñados en formato de presentación 16:9.
- Ecuaciones principales renderizadas con tipografía matemática LaTeX mediante KaTeX.
- Buscador, enlaces a los PDF en español y progreso de estudio guardado localmente.
- Flujo recomendado: estudiar primero y responder después.
- 85 preguntas trazables a un PDF y una diapositiva.
- 15 preguntas de cultura general del curso.
- Cuatro alternativas y una respuesta correcta por pregunta.
- Preguntas y alternativas aleatorizadas en cada intento.
- Temporizador de 30 segundos, puntuación con bonificación por rapidez y progreso.
- Retroalimentación inmediata, explicación y fuente.
- Pantallas de inicio, cuestionario y resultado final.
- Diseño responsive para celular y escritorio.

El resumen de los PDF y la distribución por aula están en [docs/resumen-pdfs.md](docs/resumen-pdfs.md).

## Requisitos

- Node.js 20.19 o superior.
- npm 10 o superior.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Vite mostrará una URL local, normalmente `http://localhost:5173`.

## Validar el banco

```bash
npm run validate:questions
npm run validate:guide
npm run generate:translated-pdfs
```

Los validadores comprueban:

- 100 preguntas exactas.
- 85 preguntas de diapositivas y 15 generales.
- Cobertura de las 16 aulas.
- IDs únicos, cuatro alternativas, índice de respuesta válido y ausencia de enunciados duplicados.
- 16 aulas, 303 explicaciones y correspondencia exacta con el número de páginas de cada PDF.
- Existencia de los 16 PDF traducidos y validez de las fórmulas LaTeX.

`npm run generate:translated-pdfs` regenera los PDF después de editar la guía. Requiere Chromium instalado; los archivos generados ya están incluidos en `public/pdfs-es` para el despliegue en Vercel.

## Build de producción

```bash
npm run build
npm run preview
```

El build se genera en `dist/`. El comando `build` ejecuta primero el validador del banco.

## Desplegar en Vercel

1. Crea un repositorio vacío en GitHub.
2. Desde esta carpeta ejecuta:

```bash
git init
git add .
git commit -m "Create interactive electrical machines quiz"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

3. Entra en [vercel.com/new](https://vercel.com/new) e inicia sesión.
4. Selecciona **Import Git Repository** e importa el repositorio.
5. Vercel detectará Vite automáticamente. Confirma:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Pulsa **Deploy**.
7. Al finalizar, Vercel mostrará la URL pública. Cada `git push` posterior generará un nuevo despliegue.

También se puede desplegar con la CLI:

```bash
npm install -g vercel
vercel
vercel --prod
```

## Estructura

```text
src/
  components/
    Formula.jsx
    QuizCard.jsx
    ResultScreen.jsx
    StartScreen.jsx
    StudyGuide.jsx
  data/
    questions.json
    studyGuide.js
  utils/
    shuffle.js
  App.jsx
  main.jsx
  styles.css
scripts/
  generate-translated-pdfs.mjs
  validate-questions.mjs
  validate-study-guide.mjs
docs/
  resumen-pdfs.md
```
