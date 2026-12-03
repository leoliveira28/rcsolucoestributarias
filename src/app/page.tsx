import { faq, services } from "@/lib/content";
import { site, baseUrl } from "@/lib/site";
import { Hero } from "@/components/hero";
import { Urgency } from "@/components/urgency";
import { Services } from "@/components/services";
import { Sectors } from "@/components/sectors";
import { Method } from "@/components/method";
import { Analyst } from "@/components/analyst";
import { Faq } from "@/components/faq";
import { Units } from "@/components/units";
import { FinalCta } from "@/components/final-cta";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AccountingService", "ProfessionalService"],
      "@id": `${baseUrl}/#organizacao`,
      name: site.name,
      url: baseUrl,
      description: site.description,
      telephone: `+${site.whatsapp}`,
      areaServed: { "@type": "Country", name: "Brasil" },
      address: site.units.map((unit) => ({
        "@type": "PostalAddress",
        addressLocality: unit.city.split("/")[0],
        addressRegion: unit.city.split("/")[1],
        addressCountry: "BR",
        ...((unit.address && unit.postalCode && {
          streetAddress: unit.address,
          postalCode: unit.postalCode,
        }) || {}),
      })),
      sameAs: [site.instagram, site.facebook],
      knowsAbout: [
        "Recuperação de créditos tributários",
        "Redução de INSS, PIS e COFINS com créditos julgados e homologados",
        "Parcelamento de dívidas na PGFN e na Receita Federal",
        "Laudos técnicos e de capacidade de pagamento",
        "Reforma Tributária (LC 214/2025)",
        "Teses tributárias pacificadas no STF e no STJ",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#site`,
      url: baseUrl,
      name: site.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${baseUrl}/#organizacao` },
    },
    {
      "@type": "FAQPage",
      "@id": `${baseUrl}/#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <main id="conteudo">
        <Hero />
        <Urgency />
        <Services />
        <Sectors />
        <Method />
        <Analyst />
        <Faq />
        <Units />
        <FinalCta />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
