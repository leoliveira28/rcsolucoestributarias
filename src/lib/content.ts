/**
 * Conteúdo da landing page.
 * Fontes: notas da cliente (Re) e a base de teses herdada do site do
 * Grupo Vértices (mesma família de serviços), acrescida de parcelamentos
 * federais, laudos de capacidade de pagamento, transportadoras e frigoríficos.
 */

export const nav = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#setores", label: "Setores" },
  { href: "/#metodo", label: "Método" },
  { href: "/palestras", label: "Palestras" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "Perguntas" },
] as const;

export const heroFacts = [
  {
    value: "até 20%",
    label:
      "de redução em INSS, PIS e COFINS com créditos já julgados e homologados",
  },
  {
    value: "até 30%",
    label: "de redução de impostos nos levantamentos preparados por setor",
  },
  {
    value: "5 anos",
    label: "prazo para recuperar créditos (art. 168 do CTN)",
  },
] as const;

/**
 * Duas frentes: contabilidade (base) e serviços tributários (recuperação
 * e redução). A descrição da contabilidade assertiva é rascunho — a
 * cliente vai revisar.
 */
export const accountingTrack = {
  title: "Contabilidade assertiva",
  description:
    "Escrituração completa, obrigações acessórias em dia e leitura fiscal de cada operação: a contabilidade como ferramenta de decisão, não só de apuração. É essa base limpa que sustenta cada crédito recuperado e cada redução aplicada.",
} as const;

export const services = [
  {
    title: "Recuperação de créditos",
    description:
      "PIS/COFINS, ICMS, IRPJ/CSLL e contribuições previdenciárias pagos indevidamente nos últimos cinco anos, pela via administrativa ou judicial.",
    citations: ["Tema 69 STF", "Tema 1.125 STJ", "Art. 168 CTN"],
  },
  {
    title: "Redução de INSS, PIS e COFINS",
    description:
      "Créditos já julgados e homologados viram moeda no caixa da empresa, com redução de até 20% no custo tributário — sem depender de novo julgamento e sem risco de glosa.",
    citations: ["Julgados", "Homologados", "Sem glosa"],
  },
  {
    title: "Parcelamento de dívidas federais",
    description:
      "Negociação e protocolo de parcelamentos na PGFN e na Receita Federal, com a escolha do regime mais econômico para a situação da empresa.",
    citations: ["PGFN", "Receita Federal"],
  },
  {
    title: "Laudos de capacidade de pagamento",
    description:
      "Laudo técnico que sustenta desconto no valor das parcelas dos parcelamentos, conforme a capacidade real de pagamento da empresa.",
    citations: ["Desconto nas parcelas"],
  },
  {
    title: "Laudos técnicos",
    description:
      "Perícias de energia elétrica, combustíveis, perdas e quebras que dão base técnica a créditos e exclusões na fonte.",
    citations: ["Energia", "Combustíveis", "Perdas e quebras"],
  },
  {
    title: "Reforma Tributária",
    description:
      "Transição para CBS e IBS sem sobressalto: créditos remanescentes, adequação de preços, contratos e sistemas antes de 2027.",
    citations: ["LC 214/2025", "CBS · IBS"],
  },
] as const;

export const sectorsLead =
  "Redução de impostos em até 30%, com levantamentos preparados por segmento e as teses de maior segurança jurídica de cada atividade." as const;

export const sectors = [
  {
    name: "Supermercados, distribuidoras e cerealistas",
    note: "ICMS e ICMS-ST fora da base do PIS/COFINS; produtos monofásicos.",
    image: {
      src: "/images/setores/supermercados.jpg",
      alt: "Cliente compara preços em corredor de supermercado abastecido",
    },
  },
  {
    name: "Hospitais e saúde",
    note: "Teses federais pacificadas e revisão previdenciária da folha.",
    image: {
      src: "/images/setores/hospitais.jpg",
      alt: "Corredor iluminado de hospital com equipe de saúde",
    },
  },
  {
    name: "Postos e combustíveis",
    note: "Oportunidades fiscais e previdenciárias com laudos técnicos do setor.",
    image: {
      src: "/images/setores/combustiveis.jpg",
      alt: "Bico de abastecimento em veículo em posto de combustíveis",
    },
  },
  {
    name: "Construção civil",
    note: "Créditos e retenções sobre insumos, subempreitadas e empreitadas.",
    image: {
      src: "/images/setores/construcao.jpg",
      alt: "Equipe de obra com capacetes ao lado de guindaste em canteiro",
    },
  },
  {
    name: "Indústrias e metalúrgicas",
    note: "Créditos sobre insumos, ativo imobilizado e energia (CIAP).",
    image: {
      src: "/images/setores/industrias.jpg",
      alt: "Soldador trabalhando em estrutura metálica na fábrica",
    },
  },
  {
    name: "Faculdades e educação",
    note: "Revisão de PIS/COFINS, IRPJ/CSLL e encargos da folha.",
    image: {
      src: "/images/setores/faculdades.jpg",
      alt: "Auditório universitário com fileiras de cadeiras",
    },
  },
  {
    name: "Transportadoras",
    note: "Teses da atividade de transporte: combustíveis, manutenção e insumos.",
    image: null,
  },
  {
    name: "Frigoríficos",
    note: "Créditos sobre insumos, energia e cadeia do frio, com revisão previdenciária da folha.",
    image: null,
  },
  {
    name: "Mineradoras",
    note: "Créditos sobre energia, insumos e ativo imobilizado.",
    image: {
      src: "/images/setores/mineracao.jpg",
      alt: "Caminhões de mineração em cava a céu aberto",
    },
  },
  {
    name: "Confecção e calçados",
    note: "Créditos na cadeia produtiva e revisão previdenciária.",
    image: {
      src: "/images/setores/confeccao.jpg",
      alt: "Chão de fábrica de confecção com máquinas de costura",
    },
  },
  {
    name: "Concessionárias e autopeças",
    note: "Tema 1.182 do STJ, com crédito acompanhado por cinco anos.",
    image: {
      src: "/images/setores/concessionarias.jpg",
      alt: "Loja de veículos com showroom de vidros ao entardecer",
    },
  },
] as const;

export const method = [
  {
    title: "Diagnóstico preliminar",
    description:
      "Análise das operações e das obrigações principais dos últimos cinco anos, sem compromisso, para estimar o potencial de crédito.",
  },
  {
    title: "Mapa de teses",
    description:
      "Cada oportunidade documentada com fundamento legal, jurisprudência e grau de risco. As teses pacificadas vêm primeiro.",
  },
  {
    title: "Execução",
    description:
      "Restituição e compensação pela via administrativa ou judicial, com a consultoria responsável pelo crédito do início ao fim.",
  },
  {
    title: "Acompanhamento",
    description:
      "Monitoria do benefício por cinco anos, com prestação de contas de cada etapa do recebimento.",
  },
] as const;

/** Quem conduz a análise: a gestora (Re), autorizada a aparecer no site. */
export const analyst = {
  quote: {
    before: "Toda análise é conduzida e conferida pela gestora — do diagnóstico",
    highlight: "ao acompanhamento final",
  },
  title: "Gestão sênior em cada análise",
  role: "Gestora do Grupo RC",
  bio: "A análise é conduzida pela gestora do Grupo RC, que soma mais de 20 anos de experiência na gestão empresarial, tributária e contábil. A mesma equipe responde pelo crédito do início ao fim, com prestação de contas em cada etapa.",
} as const;

export const faq = [
  {
    question: "O que são teses pacificadas?",
    answer:
      "Teses com entendimento fixado pelo STF ou pelo STJ em recursos repetitivos, que vincula os julgamentos seguintes e o CARF. São as oportunidades de menor risco jurídico, como o Tema 69, que exclui o ICMS da base do PIS/COFINS.",
  },
  {
    question: "Quanto a empresa pode reduzir?",
    answer:
      "Depende do regime tributário, do setor e do volume de operações. Nas teses com créditos já julgados e homologados, a redução em INSS, PIS e COFINS chega a 20%; nos levantamentos por setor, a redução de impostos chega a 30%. A análise aponta o valor de cada tese antes de qualquer execução.",
  },
  {
    question: "Quais empresas podem recuperar créditos?",
    answer:
      "Empresas dos regimes de Lucro Real e Lucro Presumido com operações nos últimos cinco anos. O levantamento é preparado por setor de atividade, com as teses de maior segurança jurídica de cada segmento.",
  },
  {
    question: "A Reforma Tributária encerra as recuperações?",
    answer:
      "Não de imediato. PIS e COFINS serão extintos em 2027, na transição para CBS e IBS prevista na LC 214/2025. Créditos dos últimos cinco anos continuam recuperáveis até a prescrição, e por isso a revisão é urgente: cada mês sem análise alcança novos valores.",
  },
  {
    question: "Como funciona a análise inicial?",
    answer:
      "A partir de informações básicas da empresa (regime, setor, faturamento e obrigações principais), identificamos as teses aplicáveis e estimamos o potencial de crédito. A conversa inicial é pelo WhatsApp, sem compromisso.",
  },
  {
    question: "Em quanto tempo o valor volta para o caixa?",
    answer:
      "Depende da via escolhida. Restituição e compensação na esfera administrativa costumam ser mais rápidas; ações judiciais seguem o prazo processual. O cronograma esperado faz parte do mapa de teses apresentado antes da execução.",
  },
  {
    question:
      "Como funciona o parcelamento de dívidas na PGFN e na Receita Federal?",
    answer:
      "Levantamos a situação cadastral da empresa, simulamos os regimes disponíveis (parcelamento simples, transação e outros) e protocolamos a opção mais econômica. Quando a capacidade de pagamento está comprometida, o laudo técnico pode sustentar desconto no valor das parcelas. O acompanhamento segue até a quitação.",
  },
  {
    question: "O que significa dizer que o crédito já é moeda corrente?",
    answer:
      "Créditos com julgamento concluído e homologação não dependem de nova decisão para ser aproveitados: entram no caixa como recurso disponível, sem risco de glosa na compensação. Quando o reconhecimento acontece em ação judicial, o valor é recebido por precatório — a ordem de pagamento emitida contra a fazenda pública após o trânsito em julgado.",
  },
] as const;

/** Página /palestras — Instituto Educacional. Textos em primeira versão. */
export const lectureFormats = [
  {
    title: "Reforma Tributária",
    description:
      "Como a transição para CBS e IBS muda preços, contratos, créditos e sistemas — e o que a equipe precisa decidir antes de 2027.",
  },
  {
    title: "Recorrência tributária de próprio crédito",
    description:
      "Como transformar o crédito da própria empresa em fonte recorrente de recurso: identificação, apuração e uso contínuo, sem depender de novo julgamento.",
  },
  {
    title: "Cursos e treinamentos",
    description:
      "Trilhas práticas para times contábeis, fiscais e financeiros: apuração, obrigações acessórias e leitura de oportunidades por setor.",
  },
  {
    title: "Mesa de debate tributária e contábil",
    description:
      "Encontro conduzido com as áreas tributária e contábil da empresa para alinhar decisões, prazos e responsabilidades.",
  },
] as const;
