import { site } from "@/lib/site";
import { WaLink } from "@/components/wa-link";
import { WhatsAppIcon } from "@/components/icons";

/** Bloco invertido: fundo dourado, tinta preta — o contraponto do site. */
export function FinalCta() {
  return (
    <section id="contato" className="cta" aria-labelledby="contato-title">
      <div className="wrap cta-inner">
        <div className="rv">
          <p className="eyebrow">07 · Contato</p>
          <h2 id="contato-title">
            Cada mês sem análise é crédito alcançado pela prescrição.
          </h2>
          <p className="sub">
            A conversa é direta pelo WhatsApp, com a equipe que conduz a
            análise. Traga o regime e o setor da empresa; levantamos o resto.
          </p>
        </div>

        <div className="cta-actions rv">
          <WaLink className="btn btn-ink">
            <WhatsAppIcon />
            Falar com um especialista
          </WaLink>
          <div>
            <span className="cta-label">WhatsApp</span>
            <p className="cta-phone">{site.whatsappDisplay}</p>
          </div>
          <a
            className="cta-social"
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram · rc_consultoria_tributaria
          </a>
        </div>
      </div>
    </section>
  );
}
