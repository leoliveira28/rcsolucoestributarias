/**
 * Configuração central do site.
 * Itens marcados como pendentes aguardam a cliente (Re): nome oficial do
 * grupo, CNPJ, endereços de Santos e BH, URL final do Facebook e os códigos
 * de pixel para tráfego pago.
 */
export const site = {
  /** Nome oficial do grupo ainda aguarda confirmação (domínio diz "RC Soluções Tributárias") */
  name: "RC Soluções Tributárias",
  shortName: "RC",
  url: "https://rcsolucoestributarias.com.br",
  tagline: "Gestão empresarial tributária e contábil",
  description:
    "Redução de INSS, PIS e COFINS em até 20% com créditos já julgados e homologados, contabilidade assertiva, parcelamento de dívidas federais e laudos técnicos. Unidades em São José do Rio Preto, Santos e Belo Horizonte.",

  /** WhatsApp único do site (55 + DDD + número): número de Santos da gestora */
  whatsapp: "5513991942772",
  whatsappDisplay: "(13) 99194-2772",
  whatsappMessage:
    "Olá! Vim pelo site da RC Soluções Tributárias e quero uma análise das oportunidades tributárias da minha empresa.",

  /** Redes sociais informadas pela cliente */
  instagram: "https://www.instagram.com/rc_consultoria_tributaria/",
  /** Link de compartilhamento; trocar pela URL da página quando a cliente enviar */
  facebook: "https://www.facebook.com/share/1JfvoMLxy5/",

  /** CNPJ para o rodapé: pendente */
  cnpj: null as string | null,

  /**
   * Unidades. Endereços de Santos e BH aguardam a cliente;
   * o endereço de Rio Preto foi conferido no ViaCEP (CEP 15090-035).
   */
  units: [
    {
      city: "São José do Rio Preto/SP",
      address: "Rua Doutor Raul Silva, 1603 — Sala 2",
      district: "Nova Redentora",
      postalCode: "15090-035",
      mapQuery:
        "Rua Doutor Raul Silva, 1603 - Nova Redentora, São José do Rio Preto - SP, 15090-035",
    },
    { city: "Santos/SP" },
    { city: "Belo Horizonte/MG" },
  ] as Unit[],

  /**
   * Pixels de conversão para o tráfego pago: preencher com os códigos
   * fornecidos pela cliente. Sem IDs, nenhum script de terceiros carrega.
   */
  analytics: {
    metaPixelId: null as string | null,
    googleAdsId: null as string | null,
    ga4Id: null as string | null,
  },
};

/** Unidade com endereço completo (único endereço enviado até agora: Rio Preto) */
export type UnitFull = {
  city: string;
  address: string;
  district: string;
  postalCode: string;
  mapQuery: string;
};

/** Unidade à espera do endereço enviado pela cliente */
export type Unit = { city: string } & Partial<UnitFull>;

/** Monta o deep link do WhatsApp com mensagem pré-preenchida. */
export function waLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * URL base para canonical, og:url, og:image, sitemap e dados estruturados.
 * Enquanto o domínio próprio não está apontado no DNS, usa o domínio de
 * produção do projeto na Vercel (fornecido pela própria plataforma, só o
 * hostname, sem protocolo) — sem isso, o og:image apontaria para um host
 * morto e o compartilhamento fica sem imagem. Quando o domínio entrar no
 * ar, definir NEXT_PUBLIC_SITE_URL (com protocolo) faz tudo voltar a
 * apontar para site.url.
 */
export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : site.url);
