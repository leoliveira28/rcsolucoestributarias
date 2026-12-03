import { heroFacts } from "@/lib/content";
import { site } from "@/lib/site";
import { WaLink } from "@/components/wa-link";
import { WhatsAppIcon } from "@/components/icons";

/** Abertura em pôster escuro: tinta branca, dourado e régua de unidades. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow eyebrow-dark hero-in">
              {site.tagline} · Brasil
            </p>
            <h1 id="hero-title" className="hero-in">
              Reduzimos INSS, PIS e COFINS <em>em até 20%</em> com créditos já
              julgados e homologados
            </h1>
            <p className="hero-sub hero-in">
              Crédito com julgamento concluído já é moeda no caixa da empresa,
              sem risco de glosa. Contabilidade assertiva, parcelamento de
              dívidas federais e preparação para a Reforma Tributária.
            </p>
            <div className="hero-actions hero-in">
              <WaLink className="btn btn-gold">
                <WhatsAppIcon />
                Falar com um especialista
              </WaLink>
              <a className="btn btn-ghost-dark" href="#setores">
                Ver setores atendidos
              </a>
              <p className="hero-note">
                Resposta direta com a equipe, sem formulário.
              </p>
            </div>
          </div>

          <div className="facts" aria-label="Referências-chave">
            {heroFacts.map((fact) => (
              <div className="fact" key={fact.value}>
                <div className="fact-value">{fact.value}</div>
                <span className="fact-label">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-meta">
          <span>
            {site.units.map((unit) => unit.city.split("/")[0]).join(" · ")}
          </span>
          <span>Atendimento em todo o Brasil</span>
        </div>
      </div>
    </section>
  );
}
