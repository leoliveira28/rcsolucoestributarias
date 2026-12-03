import { accountingTrack, services } from "@/lib/content";
import { SectionHead } from "@/components/section-head";

export function Services() {
  return (
    <section
      id="servicos"
      className="section section-line"
      aria-labelledby="servicos-title"
    >
      <div className="wrap">
        <SectionHead
          index="01"
          id="servicos-title"
          title="Serviços"
          lead="Duas frentes que trabalham juntas: a contabilidade que mantém a empresa em dia com as obrigações e a área tributária que recupera e reduz o imposto pago a mais."
        />

        <div className="cells rv">
          <article className="cell cell-feature" key={accountingTrack.title}>
            <h3>{accountingTrack.title}</h3>
            <p>{accountingTrack.description}</p>
          </article>

          {services.map((service, index) => (
            <article className="cell" key={service.title}>
              <span className="cell-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="cell-foot">
                {service.citations.map((citation) => (
                  <span className="chip" key={citation}>
                    {citation}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
