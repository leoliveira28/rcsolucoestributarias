import type { Metadata } from "next";
import { lectureFormats } from "@/lib/content";
import { site } from "@/lib/site";
import { WaLink } from "@/components/wa-link";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Palestras e cursos",
  description:
    "Instituto Educacional do Grupo RC: palestras sobre a Reforma Tributária, recorrência tributária de próprio crédito, cursos e treinamentos e mesas de debate das áreas tributária e contábil.",
  alternates: {
    canonical: "/palestras",
  },
};

export default function PalestrasPage() {
  return (
    <main id="conteudo">
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Instituto Educacional</p>
          <h1>Palestras, cursos e debates sobre imposto</h1>
          <p className="page-lead">
            Preparamos equipes financeiras, contábeis e fiscais para decidir
            com segurança: da Reforma Tributária ao uso do próprio crédito da
            empresa como fonte recorrente de recurso.
          </p>
        </div>
      </section>

      <section className="section section-line" aria-label="Formatos">
        <div className="wrap">
          <div className="cells">
            {lectureFormats.map((format, index) => (
              <article className="cell" key={format.title}>
                <span className="cell-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{format.title}</h3>
                <p>{format.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" aria-label="Contato">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow">Agenda</p>
            <h2>Quer uma palestra ou treinamento na sua empresa?</h2>
            <p className="sub">
              Conte o tema, o público e o formato desejado. Montamos a pauta
              sob medida para a equipe.
            </p>
          </div>
          <div className="cta-actions">
            <WaLink
              className="btn btn-ink"
              message={`Olá! Vim pelo site da ${site.name} e quero conversar sobre uma palestra ou treinamento para a minha equipe.`}
            >
              <WhatsAppIcon />
              Conversar sobre uma palestra
            </WaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
