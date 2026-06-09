import katex from "katex";

export default function Formula({ latex }) {
  if (!latex) return null;

  return (
    <div
      className="latex-formula"
      aria-label={latex}
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(latex, {
          displayMode: true,
          throwOnError: false,
          strict: false,
        }),
      }}
    />
  );
}
