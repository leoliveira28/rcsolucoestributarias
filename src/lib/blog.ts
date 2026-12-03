/**
 * Artigos do blog.
 * Cada post entra neste array e é publicado em /blog/[slug] como página
 * estática (o sitemap acompanha). Textos em primeira versão: revisar com
 * a cliente antes de divulgar em campanha.
 */
export type Post = {
  slug: string;
  title: string;
  /** Data de publicação (AAAA-MM-DD) */
  date: string;
  description: string;
  /** Corpo em parágrafos simples; trocar por MDX se os textos pedirem formatação */
  paragraphs: string[];
};

export const posts: Post[] = [
  {
    slug: "credito-julgado-homologado-moeda-corrente",
    title: "Crédito já julgado e homologado: por que funciona como moeda corrente",
    date: "2026-12-03",
    description:
      "A diferença entre discutir uma tese e aproveitar um crédito com entendimento pacificado — e por que o segundo entra no caixa sem risco de glosa.",
    paragraphs: [
      "Crédito tributário é todo valor pago a mais que a empresa tem direito de restituir ou compensar. Nem todo crédito é igual, porém. O que depende de discussão nova — um tema ainda em disputa no CARF ou na Justiça — carrega prazo e risco. O que já tem entendimento fixado pelo STF ou pelo STJ, ou foi homologado na esfera administrativa, está pronto para uso.",
      "A diferença técnica está na glosa. Glosa é a rejeição do crédito no momento da compensação: a Receita não reconhece o valor e a empresa precisa defender a tese de novo. Quando o entendimento está pacificado em recurso repetitivo, o julgamento vincula os processos seguintes e o CARF — a glosa deixa de ser o cenário principal e o crédito passa a se comportar como recurso disponível.",
      "É por isso que falamos em moeda corrente. Crédito julgado e homologado entra no caixa por compensação com débitos próprios, por restituição ou como lastro de operações, sem depender de novo julgamento. É a base da redução de INSS, PIS e COFINS que conduzimos: nas teses já julgadas e homologadas, a redução chega a 20% do custo tributário.",
      "Quando o reconhecimento vem de ação judicial com trânsito em julgado contra a fazenda pública, o recebimento acontece por precatório — a ordem de pagamento emitida pelo juízo depois do julgamento definitivo. O precatório tem fila e cronograma próprios, e entra no planejamento de fluxo de caixa como entrada datada, não como expectativa aberta.",
      "A janela de tempo é regida pelo art. 168 do CTN: cinco anos. Cada mês sem análise prescreve valores que não voltam mais. A Reforma Tributária não congela essa conta — PIS e COFINS serão extintos em 2027 na transição para CBS e IBS, e os créditos dos últimos cinco anos continuam recuperáveis até a prescrição.",
      "A análise cruza regime tributário, setor e as obrigações dos últimos cinco anos, e entrega um mapa de teses com fundamento legal e grau de risco de cada oportunidade. As teses pacificadas vêm primeiro; as demais, só com risco medido.",
      "O diagnóstico preliminar é feito a partir de informações básicas da empresa e não tem compromisso. A conversa inicial é pelo WhatsApp.",
    ],
  },
  {
    slug: "tema-69-stf-icms-pis-cofins",
    title: "Tema 69 do STF: o ICMS sai da base do PIS e da COFINS",
    date: "2026-11-26",
    description:
      "A tese pacificada que abre recuperação para praticamente toda empresa que apura PIS e COFINS sobre o faturamento — e como levantar os valores dos últimos cinco anos.",
    paragraphs: [
      "No Tema 69, o STF fixou que o ICMS não compõe a base de cálculo do PIS e da COFINS. A decisão foi tomada em recurso repetitivo, com repercussão geral: o entendimento vincula os julgamentos seguintes e o CARF. É a tese tributária federal mais conhecida da última década — e a de menor risco jurídico para quem recupera crédito.",
      "Quem se beneficia? Toda empresa de Lucro Real ou Lucro Presumido que apura PIS e COFINS pela sistemática não cumulativa sobre o faturamento: varejo, indústria, distribuição, educação, saúde, serviços tributados na alíquota cheia. O desenho da operação muda o tamanho do crédito, não a existência dele.",
      "Para supermercados, distribuidoras e cerealistas, o Tema 69 se combina com outras camadas: o ICMS substituição tributária e os produtos com tributação monofásica têm regras próprias de exclusão da base. Cada camada exige apuração específica — e é justamente a soma delas que abre o resultado nos setores de alto giro.",
      "O levantamento é feito nota a nota: destacar o ICMS de cada documento fiscal do período, refazer a base de cálculo, apurar a contribuição devida e a diferença recuperável. São sessenta meses de operações, e a apuração por estimativa ou média costuma subestimar o crédito ou abrir flanco para glosa.",
      "Com o valor mapeado, o crédito segue pela via administrativa — compensação em PER/DCOMP — ou pela judicial. Como a tese é pacificada, o cronograma é previsível e a consultoria responde pelo crédito por cinco anos, com prestação de contas de cada etapa.",
      "Dois erros que vemos com frequência: ignorar os períodos mais antigos, que são os primeiros a prescrever (art. 168 do CTN), e adiar a análise por causa da Reforma Tributária. PIS e COFINS serão extintos em 2027, mas o crédito dos últimos cinco anos continua recuperável depois disso.",
      "O levantamento começa com informações básicas da empresa — regime, setor, faturamento — e não tem compromisso. A conversa inicial é pelo WhatsApp.",
    ],
  },
  {
    slug: "parcelamento-pgfn-receita-federal",
    title: "Parcelamento na PGFN e na Receita Federal: o que avaliar antes de protocolar",
    date: "2026-11-19",
    description:
      "Dívida inscrita e débito na Receita não se tratam igual. Um roteiro para comparar regimes antes de assumir uma parcela que o caixa não vai sustentar.",
    paragraphs: [
      "São dois credores diferentes. A PGFN administra a dívida ativa da União — valores já inscritos depois da cobrança administrativa. A Receita Federal recebe o parcelamento de débitos próprios, declarados ou apurados em fiscalização. Cada um tem regimes próprios, e os termos mudam conforme os atos normativos vigentes na data do protocolo.",
      "A primeira decisão não é parcelar: é comparar. Consolidar cada dívida, levantar as condições de cada regime disponível — prazo, descontos, exigência de garantia, efeitos sobre certidões — e simular o fluxo de parcelas de cada opção. Parcelar no primeiro regime que aparece costuma custar mais caro do que a dívida original.",
      "O critério que decide é a capacidade de pagamento. Parcela que não cabe no caixa quebra em poucos meses, e a dívida volta a cobrança com o agravamento das restrições. Quando o quadro aperta, o laudo técnico de capacidade de pagamento documenta a realidade financeira da empresa e sustenta a discussão de adequação e desconto das parcelas — é uma das frentes de laudos que conduzimos.",
      "Vale lembrar o efeito sobre o dia a dia: inscrição em dívida ativa e débitos em aberto atingem certidões negativas, participações em licitações e crédito bancário. O parcelamento correto regulariza esse cenário; o incorreto apenas adia o problema com custo maior.",
      "Antes de protocolar, também vale olhar o outro lado da bola: se a empresa tem créditos tributários dos últimos cinco anos, a compensação pode reduzir o consolidado antes do parcelamento — ou eliminar a necessidade dele. Recuperação e parcelamento são decisões que precisam ser tomadas juntas.",
      "Nosso método nessa frente: levantamento da situação cadastral nos dois credores, simulação comparada dos regimes, protocolo da opção mais econômica e acompanhamento até a quitação — com o laudo de capacidade de pagamento quando o caixa está comprometido.",
      "A conversa começa pelo WhatsApp com as certidões e o quadro de débitos da empresa.",
    ],
  },
  {
    slug: "reforma-tributaria-antes-de-2027",
    title: "Reforma Tributária: o que decidir antes de 2027",
    date: "2026-11-12",
    description:
      "CBS e IBS chegam com a LC 214/2025. Um checklist prático para fiscal, comercial e sistemas — e o aviso que importa: a reforma não congela o crédito dos últimos cinco anos.",
    paragraphs: [
      "A LC 214/2025 organiza a transição para CBS e IBS, os novos tributos sobre o consumo. No cronograma atual, PIS e COFINS são extintos em 2027. Entre aqui e lá, há decisões de negócio que não podem esperar a regulamentação completa.",
      "O primeiro ponto é contábil: os créditos remanescentes de PIS e COFINS — saldos, créditos assumidos e os valores recuperáveis dos últimos cinco anos — não desaparecem com a troca do tributo. Empresas que paralisam a recuperação esperando a reforma estão deixando a janela de cinco anos correr.",
      "O segundo ponto é preço. A base de cálculo muda e a cumulatividade acaba na parcela que a CBS/IBS substitui: a carga embutida em cada produto se desloca, e o efeito não é igual para todos os itens do portfólio. A revisão de precificação é por produto e por mercado — não é um percentual único aplicado na nota geral.",
      "O terceiro ponto são contratos. Aluguel, fornecimento, representação comercial, prestação de serviços de longo prazo: toda cláusula com reajuste atrelado a tributos ou com valor embutido precisa ser relida sob a nova sistemática antes da troca efetiva.",
      "O quarto ponto é sistema. Cadastro de itens, regras de benefício fiscal em transição e emissão de documentos fiscais mudam de base. Quem começa a adequação cedo integra com folga; quem espera a véspera paga consultoria de emergência e trava emissão.",
      "O impacto é diferente por setor — o que pesa para um supermercado não pesa igual para uma indústria ou uma transportadora. Por isso o levantamento da casa é preparado por segmento, com o mapa de teses e o plano de transição no mesmo documento.",
      "Recomendação prática: comece pelo diagnóstico do que já existe — créditos a recuperar e passivos a parcelar — e monte o plano de transição em cima dele. A conversa inicial é pelo WhatsApp.",
    ],
  },
  {
    slug: "reducao-impostos-por-setor",
    title: "Redução de impostos por setor: onde cada atividade encontra crédito",
    date: "2026-11-05",
    description:
      "Das transportadoras aos frigoríficos: um mapa das teses com mais segurança jurídica por atividade — e por que o levantamento por setor chega a 30% de redução.",
    paragraphs: [
      "As leis tributárias são as mesmas para todos; as operações, não. O que abre oportunidade é o desenho da atividade — onde entra energia, como roda a logística, qual o peso da folha, quem retém o quê. Por isso o levantamento preparado por setor encontra mais do que a revisão genérica de obrigações.",
      "No varejo de alimentação, a combinação está na base de cálculo: ICMS substituição tributária e produtos monofásicos fora do PIS e da COFINS, somados ao Tema 69 do STF. É o segmento em que cada camada mal apurada deixava valores em mesa por anos.",
      "Em hospitais, saúde e educação, o volume costuma estar na folha e nas teses federais pacificadas: revisão previdenciária e revisão de PIS/COFINS, IRPJ e CSLL andam juntos. Em indústrias, metalúrgicas e mineradoras, o foco é crédito sobre insumos, energia (CIAP) e ativo imobilizado. Na construção civil, insumos, subempreitadas e retenções.",
      "Duas atividades recentes do mapa: transportadoras, com teses sobre combustíveis, manutenção e insumos da operação; e frigoríficos, com energia, cadeia do frio e revisão previdenciária da folha. Nos postos e combustíveis, os laudos técnicos sustentam as perdas e quebras; nas concessionárias, o Tema 1.182 do STJ vem com crédito acompanhado por cinco anos.",
      "Nos levantamentos preparados por segmento, a redução de impostos chega a 30%. O número é teto, não promessa: depende do regime tributário, do volume de operações e de quantas teses se aplicam de fato — e é o mapa de teses, apresentado antes de qualquer execução, que mostra o valor de cada uma.",
      "O levantamento cruza regime, setor e as obrigações dos últimos cinco anos (art. 168 do CTN) e prioriza as teses pacificadas. Setor fora da lista não significa ausência de oportunidade: significa análise a fazer.",
      "O diagnóstico preliminar por setor é sem compromisso. A conversa inicial é pelo WhatsApp, com o nome do setor e o regime da empresa.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Exibe a data de publicação no padrão suíço do site: dd.mm.aaaa */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}
