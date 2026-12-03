import { method } from "@/lib/content";
import { SectionHead } from "@/components/section-head";

/** Método em faixa de quatro colunas separadas por hairline. */
export function Method() {
  return (
    <section
      id="metodo"
      className="section section-line"
      aria-labelledby="metodo-title"
    >
      <div className="wrap">
        <SectionHead
          index="03"
          id="metodo-title"
          title="Método"
          lead="Um processo documentado em quatro etapas. Você sabe onde está cada crédito antes da execução começar."
        />

        <ol className="strip rv">
          {method.map((step, index) => (
            <li className="strip-cell" key={step.title}>
              <span className="strip-num" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
