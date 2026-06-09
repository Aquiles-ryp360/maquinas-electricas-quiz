import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import katex from "katex";
import { studyGuide } from "../src/data/studyGuide.js";

const execFileAsync = promisify(execFile);
const outputDirectory = new URL("../public/pdfs-es/", import.meta.url);
const temporaryDirectory = await mkdtemp(join(tmpdir(), "electroquiz-pdf-"));
const katexFontsPath = fileURLToPath(new URL("../node_modules/katex/dist/fonts/", import.meta.url));
const katexCss = (await readFile(new URL("../node_modules/katex/dist/katex.min.css", import.meta.url), "utf8"))
  .replaceAll("url(fonts/", `url(file://${katexFontsPath}`);

await mkdir(outputDirectory, { recursive: true });

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createHtml(aula) {
  const pages = aula.slides.map((item, index) => `
    <section class="slide">
      <header>
        <div class="course">Máquinas Eléctricas II</div>
        <div class="lesson">${escapeHtml(aula.label)} · Diapositiva ${index + 1} de ${aula.slides.length}</div>
      </header>

      <main>
        <div class="number">${String(index + 1).padStart(2, "0")}</div>
        <div class="content">
          <p class="section">Versión en español</p>
          <h1>${escapeHtml(item.title)}</h1>
          <p class="explanation">${escapeHtml(item.explanation)}</p>
          ${item.formula ? `
            <div class="formula">
              ${katex.renderToString(item.formula, {
                displayMode: true,
                throwOnError: false,
                strict: false,
              })}
            </div>
          ` : ""}
          ${item.key ? `
            <div class="key">
              <strong>Concepto o fórmula clave</strong>
              <span>${escapeHtml(item.key)}</span>
            </div>
          ` : ""}
        </div>
      </main>

      <footer>
        <span>${escapeHtml(aula.title)}</span>
        <span>Traducción y explicación basada en la diapositiva original</span>
      </footer>
    </section>
  `).join("");

  return `<!doctype html>
  <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtml(aula.label)} en español</title>
      <style>
        ${katexCss}
        @page { size: 13.333in 7.5in; margin: 0; }
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; color: #201936; }
        .slide {
          position: relative;
          width: 13.333in;
          height: 7.5in;
          padding: 0.42in 0.58in 0.35in;
          overflow: hidden;
          background:
            linear-gradient(90deg, #46178f 0 0.12in, transparent 0.12in),
            radial-gradient(circle at 92% 15%, rgba(106, 66, 182, 0.11) 0 1.25in, transparent 1.27in),
            linear-gradient(135deg, #ffffff 0%, #f8f5fd 100%);
          page-break-after: always;
        }
        .slide:last-child { page-break-after: auto; }
        header, footer { display: flex; align-items: center; justify-content: space-between; }
        header { height: 0.48in; padding-bottom: 0.14in; border-bottom: 2px solid #e7def5; }
        .course { color: #46178f; font-weight: 800; font-size: 13pt; }
        .lesson { color: #756d82; font-weight: 700; font-size: 9pt; }
        main { display: grid; grid-template-columns: 1.05in 1fr; gap: 0.42in; height: 5.92in; align-items: center; }
        .number {
          display: grid;
          width: 0.92in;
          height: 0.92in;
          place-items: center;
          color: #fff;
          font-size: 26pt;
          font-weight: 900;
          background: #46178f;
          border-radius: 0.22in;
          box-shadow: 0 0.12in 0.25in rgba(70, 23, 143, 0.2);
        }
        .content { max-width: 10.3in; }
        .section {
          margin: 0 0 0.12in;
          color: #e34a42;
          font-size: 8.5pt;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        h1 {
          margin: 0 0 0.26in;
          color: #321169;
          font-size: 25pt;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .explanation {
          max-width: 10in;
          margin: 0;
          color: #4e4759;
          font-size: 15pt;
          line-height: 1.52;
        }
        .formula {
          margin-top: 0.3in;
          padding: 0.19in 0.24in;
          color: #321169;
          font-size: 17pt;
          background: #ffffff;
          border: 2px solid #daccef;
          border-radius: 0.12in;
          box-shadow: 0 0.08in 0.2in rgba(70, 23, 143, 0.08);
        }
        .formula .katex-display { margin: 0; }
        .key {
          display: flex;
          gap: 0.18in;
          margin-top: 0.34in;
          padding: 0.2in 0.24in;
          align-items: baseline;
          color: #3e2d5e;
          font-size: 12pt;
          background: #eee7fa;
          border-left: 0.08in solid #6a42b6;
          border-radius: 0.08in;
        }
        .key strong { color: #46178f; white-space: nowrap; }
        footer { height: 0.3in; padding-top: 0.12in; color: #817a8d; font-size: 7.5pt; border-top: 1px solid #e7e1ee; }
      </style>
    </head>
    <body>${pages}</body>
  </html>`;
}

for (const aula of studyGuide) {
  const htmlPath = join(temporaryDirectory, `${aula.id}.html`);
  const pdfPath = fileURLToPath(new URL(`${aula.id}-es.pdf`, outputDirectory));
  await writeFile(htmlPath, createHtml(aula), "utf8");

  await execFileAsync("chromium", [
    "--headless",
    "--no-sandbox",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${pdfPath}`,
    `file://${htmlPath}`,
  ]);

  console.log(`Generado ${aula.id}-es.pdf (${aula.slides.length} diapositivas).`);
}
