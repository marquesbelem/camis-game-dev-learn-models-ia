import {
  AIModelSpec,
  ModelMetricProfile,
  ThinkingLevel,
  ThinkingMetricOverrides,
} from "@/types/game";

export interface AntigravityThinkingLevelInfo {
  level: ThinkingLevel;
  speed: number;
  depth: number;
  quota: number;
  usage: string;
}

export const ANTIGRAVITY_SPECIAL_INFO: {
  thinkingLevels: readonly AntigravityThinkingLevelInfo[];
  nanoBanana: {
    name: string;
    description: string;
  };
} = {
  thinkingLevels: [
    {
      level: "Low",
      speed: 5,
      depth: 2,
      quota: 1,
      usage: "Edições rápidas e menor consumo de cota.",
    },
    {
      level: "Medium",
      speed: 4,
      depth: 3,
      quota: 2,
      usage: "Equilíbrio padrão para o dia a dia dev.",
    },
    {
      level: "High",
      speed: 2,
      depth: 4,
      quota: 4,
      usage: "Planejamento detalhado e debug multi-arquivo.",
    },
    {
      level: "Extra",
      speed: 1,
      depth: 5,
      quota: 5,
      usage: "Profundidade máxima (Neon e Hydrogen).",
    },
  ],
  nanoBanana: {
    name: "Nano Banana 2",
    description:
      "Motor visual automático do Antigravity para criar mockups de UI, imagens e diagramas.",
  },
};

export const AI_MODELS: AIModelSpec[] = [
  {
    id: "antigravity-orchestrator",
    name: "Orchestrator (Antigravity)",
    shortName: "Orchestrator",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Auto (Planejador + Executor)",
    tierLabel: "Modo Dupla • Padrão Recomendado",
    tagline:
      "Planejador de fronteira (Neon/Carbon/Opus) + Executor veloz (Hydrogen/Sonnet) na mesma tarefa.",
    superpower: "Planeja como Sênior e executa em alta velocidade",
    useTags: ["Features completas", "Debug multi-arquivo", "Economizar cota"],
    avoidTags: ["Edição de 1 linha", "Script trivial"],
    contextWindowLabel: "Multi-Modelo",
    costLabel: "$$ Otimizado",
    speedLabel: "Ágil + Preciso",
    summary:
      "Explora em modo leitura com um planejador topo de linha, delega edições/testes para um executor rápido e replaneja se houver imprevisto.",
    melhorPara: [
      "Desenvolvimento diário de features completas e refatorações",
      "Debugging onde o plano pode precisar de ajustes após testes",
      "Economizar cota Pro mantendo qualidade de planejamento sênior",
    ],
    evitarQuando: [
      "Edições triviais de uma linha onde Hydrogen direto já resolve",
      "Tarefas onde cada micro-passo exige raciocínio único máximo",
    ],
    exemploRealDev:
      "Carbon/Neon planeja a arquitetura e Hydrogen edita arquivos e roda `npm run build`.",
    metrics: {
      velocidade: 4,
      raciocinio: 5,
      economiaCusto: 4,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    shortName: "4 Neon",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High • Extra",
    supportedThinkingLevels: ["Low", "Medium", "High", "Extra"],
    thinkingProfiles: {
      Low: { velocidade: 5, raciocinio: 3.5, economiaCusto: 4 },
      Medium: { velocidade: 4, raciocinio: 4, economiaCusto: 3 },
      High: { velocidade: 3, raciocinio: 4.5, economiaCusto: 2 },
      Extra: { velocidade: 2, raciocinio: 5, economiaCusto: 1 },
    },
    tierLabel: "Antigravity Fronteira • Pro/Ultra",
    tagline:
      "Padrão no topo do seletor do Antigravity, unindo agilidade interativa e raciocínio profundo.",
    superpower: "Sweet spot do Antigravity com nível Extra",
    useTags: ["Full-stack geral", "Bugs difíceis (Extra)", "Planejador padrão"],
    avoidTags: ["Plano Free/Plus", "Tarefas triviais"],
    contextWindowLabel: "512K tokens",
    costLabel: "$$$ Pro/Ultra",
    speedLabel: "Ágil",
    summary:
      "Ponto de equilíbrio da geração Gemini 4 no Antigravity. Suporta 4 níveis de esforço (incluindo Extra/xhigh) e atua como Planejador padrão.",
    melhorPara: [
      "Conversas novas no Antigravity para engenharia de software geral",
      "Alternar de edições ágeis (Low/Medium) até bugs complexos (Extra)",
      "Atuar como Planejador padrão do Orchestrator em planos Pro/Ultra",
    ],
    evitarQuando: [
      "Contas Free/Plus (use Gemini 4 Hydrogen)",
      "Scripts triviais que não precisam de cota Pro",
    ],
    exemploRealDev:
      "Construir fluxo full-stack em Medium e subir para Extra ao investigar bug difícil.",
    metrics: {
      velocidade: 4,
      raciocinio: 4,
      economiaCusto: 3,
      multimodalidade: 5,
      janelaContexto: 4,
    },
  },
  {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    shortName: "4 Carbon",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High",
    supportedThinkingLevels: ["Low", "Medium", "High"],
    thinkingProfiles: {
      Low: { velocidade: 4, raciocinio: 4, economiaCusto: 3 },
      Medium: { velocidade: 3, raciocinio: 4.5, economiaCusto: 2 },
      High: { velocidade: 2, raciocinio: 5, economiaCusto: 1 },
    },
    tierLabel: "Antigravity Arquitetura Longa",
    tagline:
      "Especialista em planejamento arquitetural de longo horizonte e refatorações massivas.",
    superpower: "Arquiteto de longo horizonte e grandes migrações",
    useTags: ["Arquitetura", "Refatoração grande", "Enterprise Planner"],
    avoidTags: ["Atualizar pacotes", "Ajuste simples CSS"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro/Ent",
    speedLabel: "Deliberado",
    summary:
      "Voltado para decisões estruturais de longo horizonte e grandes migrações. É também o Planejador oficial do Orchestrator no Gemini Enterprise.",
    melhorPara: [
      "Arquitetura de longo horizonte e sistemas distribuídos",
      "Refatorações grandes cruzando múltiplos módulos",
      "Planejador oficial do Orchestrator no Gemini Enterprise",
    ],
    evitarQuando: [
      "Atualização simples de pacotes ou formatação",
      "Ajustes rápidos de UI onde Hydrogen responde antes",
    ],
    exemploRealDev:
      "Planejar migração crítica de banco em produção e delegar execução ao Hydrogen.",
    metrics: {
      velocidade: 3,
      raciocinio: 4.5,
      economiaCusto: 2,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-4-argon",
    name: "Gemini 4 Argon",
    shortName: "4 Argon",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High",
    supportedThinkingLevels: ["Low", "Medium", "High"],
    thinkingProfiles: {
      Low: { velocidade: 4, raciocinio: 4, economiaCusto: 3 },
      Medium: { velocidade: 3, raciocinio: 4.5, economiaCusto: 2 },
      High: { velocidade: 2, raciocinio: 5, economiaCusto: 1 },
    },
    tierLabel: "Antigravity Engenharia Pesada",
    tagline:
      "Focado em engenharia pesada, fluxos corporativos densos e cibersegurança.",
    superpower: "Blindagem de segurança e concorrência crítica",
    useTags: ["Cibersegurança", "Race conditions", "Sistemas críticos"],
    avoidTags: ["Protótipo rápido", "Cota apertada"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro/Ultra",
    speedLabel: "Deliberado",
    summary:
      "Construído para cenários de fronteira com máxima robustez técnica, auditoria de segurança e concorrência crítica no Antigravity.",
    melhorPara: [
      "Análise de cibersegurança e vulnerabilidades",
      "Caça a race conditions e falhas de concorrência",
      "Workflows corporativos de missão crítica",
    ],
    evitarQuando: [
      "Prototipagem rápida de interface",
      "Orçamentos de cota apertados para tarefas simples",
    ],
    exemploRealDev:
      "Auditar autenticação OAuth, multi-tenant e filas assíncronas de pagamento.",
    metrics: {
      velocidade: 3,
      raciocinio: 4.5,
      economiaCusto: 2,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    shortName: "4 Hydrogen",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High • Extra",
    supportedThinkingLevels: ["Low", "Medium", "High", "Extra"],
    thinkingProfiles: {
      Low: { velocidade: 5, raciocinio: 3, economiaCusto: 5 },
      Medium: { velocidade: 5, raciocinio: 3.5, economiaCusto: 5 },
      High: { velocidade: 4, raciocinio: 4, economiaCusto: 4 },
      Extra: { velocidade: 3.5, raciocinio: 4.5, economiaCusto: 3 },
    },
    tierLabel: "Antigravity Veloz • Todos os Planos",
    tagline:
      "Motor rápido em todos os planos do Antigravity (inclusive Free) e Executor padrão.",
    superpower: "Velocidade máxima no dia a dia + Plano Free",
    useTags: ["Testes unitários", "Manutenção/Docs", "Executor rápido"],
    avoidTags: ["Arquitetura do zero", "Bug sistêmico ambíguo"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ Todos Planos",
    speedLabel: "Ultrarrápido",
    summary:
      "Otimizado para velocidade e manutenção cotidiana sem fase separada de planejamento. Executor padrão no modo Orchestrator.",
    melhorPara: [
      "Manutenção diária: pacotes, boilerplate e docs",
      "Escrever testes unitários para funções claras",
      "Executar planos criados no modo Orchestrator",
    ],
    evitarQuando: [
      "Desenhar arquiteturas distribuídas inéditas do zero",
      "Depurar bugs sistêmicos altamente ambíguos sozinho",
    ],
    exemploRealDev:
      "Gerar 5 testes unitários, atualizar README e rodar build em segundos.",
    metrics: {
      velocidade: 5,
      raciocinio: 3.5,
      economiaCusto: 5,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-flash",
    name: "Gemini Flash (3.8 / 3.7)",
    shortName: "3.8 Flash",
    family: "gemini",
    environment: "both",
    tierLabel: "Agilidade Multimodal & Agentes",
    tagline:
      "Velocidade de ponta com multimodalidade nativa para API e Antigravity (Série 3).",
    superpower: "Lê vídeo/print + código com resposta relâmpago",
    useTags: ["Vídeo/Print + Código", "Agentes rápidos", "API tempo real"],
    avoidTags: ["Algoritmo extremo", "Lote mecânico simples"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Econômico",
    speedLabel: "Muito Rápido",
    summary:
      "Motor ágil que une alta velocidade, ótimo código e multimodalidade nativa (vídeo, áudio, imagem, PDF).",
    melhorPara: [
      "Debugging visual: vídeo/print de UI quebrada + código",
      "Assistentes de IDE rápidos e agentes de execução",
      "Features em tempo real com baixo custo",
    ],
    evitarQuando: [
      "Bugs algorítmicos raríssimos de raciocínio máximo",
      "Tarefas mecânicas em lote onde Flash-Lite já resolve",
    ],
    exemploRealDev:
      "Analisar vídeo MP4 de modal piscando no iOS + TSX e corrigir em segundos.",
    metrics: {
      velocidade: 5,
      raciocinio: 4,
      economiaCusto: 4,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-pro",
    name: "Gemini Pro (3.1 Pro)",
    shortName: "3.1 Pro",
    family: "gemini",
    environment: "both",
    tierLabel: "Raciocínio & Contexto 1M+",
    tagline:
      "Flagship para raciocínio estrutural, repositórios inteiros via API e Antigravity Enterprise.",
    superpower: "Engole monorepos inteiros + diagramas em 1M+ tokens",
    useTags: ["Monorepo inteiro", "Algoritmo denso", "Diagramas + Código", "Relatórios 1M+"],
    avoidTags: ["Classificar tags", "Autocomplete simples"],
    contextWindowLabel: "1M+ tokens",
    costLabel: "$$$ Flagship",
    speedLabel: "Moderado",
    summary:
      "Raciocínio estrutural profundo e compreensão simultânea de bases de código gigantescas e documentação extensa.",
    melhorPara: [
      "Ingerir repositórios inteiros + specs em 1 contexto",
      "Relatórios densos cruzando dezenas de PDFs, planilhas e gráficos",
      "Projetar arquiteturas e algoritmos complexos",
      "Análise multimodal profunda de diagramas",
    ],
    evitarQuando: [
      "Classificação simples ou autocomplete de uma linha",
      "Alto volume simples onde Flash/Lite bastam",
    ],
    exemploRealDev:
      "Cruzar 80 arquivos de backend + SQL + diagrama de infra para achar falhas.",
    metrics: {
      velocidade: 3,
      raciocinio: 5,
      economiaCusto: 2,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-flash-lite",
    name: "Gemini Flash-Lite",
    shortName: "Flash-Lite",
    family: "gemini",
    environment: "api",
    tierLabel: "Throughput Máximo (API)",
    tagline: "Campeão de custo-eficiência do Google via API para escala massiva.",
    superpower: "Custo mínimo para milhões de logs e traduções",
    useTags: ["200k+ logs/dia", "Moderação", "Tradução em lote"],
    avoidTags: ["Arquitetura", "Debug complexo"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ Ultrabaixo",
    speedLabel: "Instantâneo",
    summary:
      "Máxima taxa de tokens por segundo e menor custo por milhão de tokens em APIs de alto volume.",
    melhorPara: [
      "Processamento em massa de logs e telemetria",
      "Tradução rápida de UI e metadados em lote",
      "Roteamento inicial de intenções",
    ],
    evitarQuando: [
      "Decisões de arquitetura ou debugging complexo",
      "Regras de negócio críticas",
    ],
    exemploRealDev:
      "Classificar 100.000 feedbacks por hora em milissegundos gastando centavos.",
    metrics: {
      velocidade: 5,
      raciocinio: 2,
      economiaCusto: 5,
      multimodalidade: 4,
      janelaContexto: 4,
    },
  },
  {
    id: "claude-haiku",
    name: "Claude Haiku",
    shortName: "Haiku",
    family: "claude",
    environment: "api",
    tierLabel: "Velocidade & Alto Volume (API)",
    tagline: "O velocista econômico da Anthropic para tarefas bem delimitadas.",
    superpower: "Triagem instantânea e extração JSON econômica",
    useTags: ["Triagem de issues", "Extrair JSON", "Subagentes leves"],
    avoidTags: ["Microsserviços do zero", "Legado acoplado"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ Baixíssimo",
    speedLabel: "Ultrarrápido",
    summary:
      "Latência mínima e alto volume em pipelines automatizados. Excelente classificador, extrator ou subagente leve.",
    melhorPara: [
      "Triagem automática de logs de CI/CD e issues",
      "Extração estruturada de JSON",
      "Scripts simples e subagentes rápidos",
    ],
    evitarQuando: [
      "Projetar arquitetura de microsserviços do zero",
      "Refatorar múltiplos arquivos acoplados",
    ],
    exemploRealDev:
      "Rotular 10.000 issues/dia no GitHub em bug, dúvida ou feature.",
    metrics: {
      velocidade: 5,
      raciocinio: 2,
      economiaCusto: 5,
      multimodalidade: 3,
      janelaContexto: 4,
    },
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet 5.5",
    shortName: "Sonnet 5.5",
    family: "claude",
    environment: "both",
    thinkingLevels: "Thinking integrado",
    tierLabel: "Equilíbrio Diário (API & Antigravity)",
    tagline: "O padrão ouro diário da família Claude para código limpo e debugging.",
    superpower: "Código limpo e cirúrgico no dia a dia da sprint",
    useTags: ["Features diárias", "Testes unitários", "Review de PR", "Slides & Decks"],
    avoidTags: ["Milhões de logs", "Ambiguidade extrema"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Moderado",
    speedLabel: "Rápido",
    summary:
      "Combina excelente qualidade de código e velocidade. No Antigravity atua como Claude Sonnet 5.5 (thinking) e Executor.",
    melhorPara: [
      "Desenvolvimento diário de features e endpoints",
      "Apresentações (slides HTML/Marp), storytelling e textos executivos",
      "Debugging de stack traces e testes unitários",
      "Executor ágil em fluxos agênticos",
    ],
    evitarQuando: [
      "Micro-tarefas em escala de milhões (Haiku é bem mais barato)",
      "Problemas arquiteturais extremamente ambíguos",
    ],
    exemploRealDev:
      "Implementar endpoint REST autenticado + testes de integração + tela React.",
    metrics: {
      velocidade: 4,
      raciocinio: 4,
      economiaCusto: 3,
      multimodalidade: 4,
      janelaContexto: 4,
    },
  },
  {
    id: "claude-opus",
    name: "Claude Opus 5.5",
    shortName: "Opus 5.5",
    family: "claude",
    environment: "both",
    thinkingLevels: "Thinking integrado",
    tierLabel: "Raciocínio Profundo (API & Antigravity)",
    tagline: "O arquiteto sênior da Anthropic para problemas complexos e longos.",
    superpower: "Cirurgião de código legado e agentes complexos",
    useTags: ["Refatorar legado", "Migração crítica", "Planejador sênior"],
    avoidTags: ["CSS simples", "Alto volume barato"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Premium",
    speedLabel: "Deliberado",
    summary:
      "Raciocínio profundo e loops agênticos de longo horizonte. No Antigravity, atua como Opus 5.5 (thinking) e Planejador.",
    melhorPara: [
      "Arquitetura distribuída e migrações críticas",
      "Refatoração profunda de código legado acoplado",
      "Auditoria de segurança e concorrência",
    ],
    evitarQuando: [
      "Autocompletar simples ou formatação",
      "Pipelines de altíssimo volume com orçamento curto",
    ],
    exemploRealDev:
      "Desacoplar monolito legado de pagamentos sem quebrar contratos.",
    metrics: {
      velocidade: 2,
      raciocinio: 5,
      economiaCusto: 1,
      multimodalidade: 4,
      janelaContexto: 4,
    },
  },
];

export function getModelById(id: string): AIModelSpec | undefined {
  return AI_MODELS.find((m) => m.id === id);
}

export interface ResolvedModelThinking {
  metrics: ModelMetricProfile;
  isAdjustable: boolean;
  effectiveLevel: ThinkingLevel | null;
  isCapped: boolean;
  deltas: ThinkingMetricOverrides;
}

export function resolveModelWithThinking(
  model: AIModelSpec,
  selectedLevel: ThinkingLevel
): ResolvedModelThinking {
  if (!model.supportedThinkingLevels?.length || !model.thinkingProfiles) {
    return {
      metrics: model.metrics,
      isAdjustable: false,
      effectiveLevel: null,
      isCapped: false,
      deltas: {
        velocidade: 0,
        raciocinio: 0,
        economiaCusto: 0,
      },
    };
  }

  const supportsSelected = model.supportedThinkingLevels.includes(selectedLevel);
  const effectiveLevel = supportsSelected
    ? selectedLevel
    : model.supportedThinkingLevels[model.supportedThinkingLevels.length - 1];
  const isCapped = !supportsSelected;

  const override = model.thinkingProfiles[effectiveLevel];
  const metrics: ModelMetricProfile = override
    ? { ...model.metrics, ...override }
    : model.metrics;

  const baseline = model.thinkingProfiles.Medium ?? model.metrics;

  return {
    metrics,
    isAdjustable: true,
    effectiveLevel,
    isCapped,
    deltas: {
      velocidade: Number((metrics.velocidade - baseline.velocidade).toFixed(1)),
      raciocinio: Number((metrics.raciocinio - baseline.raciocinio).toFixed(1)),
      economiaCusto: Number(
        (metrics.economiaCusto - baseline.economiaCusto).toFixed(1)
      ),
    },
  };
}
