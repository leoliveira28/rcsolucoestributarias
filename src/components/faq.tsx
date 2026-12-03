import { faq } from "@/lib/content";
import { SectionHead } from "@/components/section-head";

/** FAQ editorial: pergunta à esquerda, resposta à direita, tudo visível. */
export function Faq() {
  return (
    <section
      id="faq"
      className="section section-line"
      aria-labelledby="faq-title"
    >
      <div className="wrap">
        <SectionHead
          index="05"
          id="faq-title"
          title="Perguntas frequentes"
          lead="O que costumam perguntar antes do primeiro contato."
        />

        <div className="rv">
          {faq.map((item, index) => (
            <div className="faq-row" key={item.question}>
              <p className="faq-q">
                <span className="faq-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.question}
              </p>
              <p className="faq-a">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
