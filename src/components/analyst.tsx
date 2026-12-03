import { analyst } from "@/lib/content";
import { SectionHead } from "@/components/section-head";

const principles = [
  {
    strong: "Evidência",
    span: "toda tese apoiada em lei, tema repetitivo e jurisprudência do CARF",
  },
  {
    strong: "Risco calibrado",
    span: "prioridade às teses pacificadas; as demais, só com risco medido",
  },
  {
    strong: "Responsabilidade",
    span: "monitoria por cinco anos após cada crédito aproveitado",
  },
];

/** Recorte claro com o retrato à esquerda e o recado da gestora à direita. */
export function Analyst() {
  return (
    <section
      id="sobre"
      className="section section-line analyst"
      aria-labelledby="sobre-title"
    >
      <div className="wrap">
        <SectionHead index="04" id="sobre-title" title="Quem conduz a análise" />

        <div className="analyst-grid">
          <div className="rv">
            <div className="analyst-photo" aria-hidden="true">
              <span className="analyst-mark">RC</span>
            </div>
            <p className="analyst-caption">{analyst.role}</p>
          </div>

          <div className="rv">
            <blockquote>
              {analyst.quote.before} <em>{analyst.quote.highlight}</em>.
            </blockquote>
            <p className="analyst-bio">{analyst.bio}</p>
            <ul className="principles">
              {principles.map((principle) => (
                <li key={principle.strong}>
                  <strong>{principle.strong}</strong>
                  <span>{principle.span}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
