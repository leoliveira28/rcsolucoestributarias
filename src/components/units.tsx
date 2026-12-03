import { site } from "@/lib/site";
import { SectionHead } from "@/components/section-head";

/** Endereços em tabela + faixa de mapa larga da unidade de Rio Preto. */
export function Units() {
  const mapped = site.units.find((unit) => "mapQuery" in unit && unit.mapQuery);

  return (
    <section
      id="unidades"
      className="section section-line"
      aria-labelledby="unidades-title"
    >
      <div className="wrap">
        <SectionHead
          index="06"
          id="unidades-title"
          title="Unidades"
          lead="Atendimento em todo o Brasil, com unidades em São José do Rio Preto, Santos e Belo Horizonte."
        />

        <div className="rv">
          {site.units.map((unit) => (
            <div className="unit-row" key={unit.city}>
              <h3>{unit.city}</h3>
              {unit.address ? (
                <p className="unit-address">
                  {unit.address}
                  <br />
                  {unit.district} · CEP {unit.postalCode}
                </p>
              ) : (
                <p className="unit-pending">Endereço em atualização</p>
              )}
            </div>
          ))}

          {mapped?.mapQuery ? (
            <div className="unit-map-banner">
              <iframe
                title={`Mapa — ${site.name}, ${mapped.city}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  mapped.mapQuery,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
