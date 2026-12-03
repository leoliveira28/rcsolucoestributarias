# RC Soluções Tributárias

Landing page do Grupo RC (gestão empresarial tributária e contábil), para o domínio `rcsolucoestributarias.com.br`, pronta para tráfego pago.

Mesma stack e linguagem visual do site do [Grupo Vértices](../grupovertices) (família do mesmo cliente): Next.js 16 App Router + React 19 + CSS puro, estilo grid suíço, preto e dourado extraídos da logo (`logo.jpeg`).

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Configuração central

Tudo em [`src/lib/site.ts`](src/lib/site.ts): nome, WhatsApp, redes, unidades, CNPJ e pixels. Conteúdo das seções em [`src/lib/content.ts`](src/lib/content.ts).

```
src/
├── app/                    rotas: / , /palestras , /blog , /blog/[slug]
│   ├── opengraph-image.tsx  imagem OG gerada no build
│   └── robots/sitemap/manifest
├── components/             header, hero, serviços, setores, método, gestora,
│                           FAQ, unidades+mapa, CTA final, botão flutuante WA
└── lib/                    site.ts (config), content.ts (conteúdo),
                            blog.ts (posts), analytics.ts (conversões)
```

## Tráfego pago

Os cliques de WhatsApp disparam `trackConversion("Contact")` ([`src/lib/analytics.ts`](src/lib/analytics.ts)). Preencher os IDs em `site.ts` → `analytics` (`metaPixelId`, `googleAdsId`, `ga4Id`) para ativar os pixels. Sem IDs, nenhum script de terceiros carrega.

## Pendências da cliente (Re)

- [ ] Nome oficial do grupo (Grupo RC × RC Soluções × RC Consultoria)
- [ ] CNPJ do rodapé
- [ ] Endereços de Santos/SP e Belo Horizonte/MG
- [ ] URL da página do Facebook (hoje é um link de compartilhamento)
- [ ] Foto da gestora e da equipe (slot em `analyst.tsx`)
- [ ] Revisão dos textos: "Contabilidade assertiva", página /palestras e as respostas novas do FAQ (parcelamento e "moeda corrente")
- [ ] Códigos de pixel (Meta / Google Ads / GA4)
- [ ] Fotos de Transportadoras e Frigoríficos (tiles tipográficos como placeholder)
- [ ] Revisão dos artigos do blog (5 rascunhos prontos em [`src/lib/blog.ts`](src/lib/blog.ts): crédito julgado/homologado, Tema 69, parcelamento PGFN/RFB, Reforma Tributária e redução por setor)

## Deploy

DNS do domínio ainda aponta para o padrão do Registro.br (`a.auto.dns.br`); apontar para a hospedagem quando o deploy existir (Vercel, como o Vértices). Configurar o domínio no projeto Vercel + zona DNS.
