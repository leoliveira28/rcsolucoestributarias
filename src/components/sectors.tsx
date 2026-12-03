import Image from "next/image";
import { sectors, sectorsLead } from "@/lib/content";
import { SectionHead } from "@/components/section-head";
import { WaLink } from "@/components/wa-link";
import { ArrowUpRight } from "@/components/icons";

/** Setores em registro tabular: número, nome, tese, miniatura e seta. */
export function Sectors() {
  return (
    <section
      id="setores"
      className="section section-line"
      aria-labelledby="setores-title"
    >
      <div className="wrap">
        <SectionHead index="02" id="setores-title" title="Setores atendidos" lead={sectorsLead} />

        <div className="rv">
          <div className="reg-head" aria-hidden="true">
            <span>Nº</span>
            <span>Setor</span>
            <span>Onde está a oportunidade</span>
            <span />
            <span />
          </div>

          {sectors.map((sector, index) => (
            <WaLink
              className="reg-row"
              key={sector.name}
              message={`Olá! Vim pelo site da RC Soluções Tributárias e quero uma análise das oportunidades tributárias para o setor de ${sector.name}.`}
            >
              <span className="reg-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{sector.name}</h3>
              <span className="reg-note">{sector.note}</span>
              {sector.image ? (
                <span className="reg-thumb">
                  <Image
                    src={sector.image.src}
                    alt=""
                    fill
                    sizes="64px"
                    style={{ objectFit: "cover" }}
                  />
                </span>
              ) : (
                <span className="reg-thumb reg-thumb-mark" aria-hidden="true">
                  {sector.name.slice(0, 1)}
                </span>
              )}
              <span className="reg-arrow">
                <ArrowUpRight />
              </span>
            </WaLink>
          ))}

          <div className="reg-more">
            <p>Seu setor não está na lista? As teses podem se aplicar do mesmo jeito.</p>
            <WaLink
              className="btn btn-ghost"
              message="Olá! Quero saber se há oportunidades tributárias para o meu setor."
            >
              Consultar meu setor
            </WaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
