import { AIModelSpec } from "@/types/game";

export const ANTIGRAVITY_SPECIAL_INFO = {
  thinkingLevels: [
    {
      level: "Low",
      usage: "Respostas imediatas e edições rápidas com menor consumo de cota.",
    },
    {
      level: "Medium (Padrão)",
      usage: "Equilíbrio ideal entre raciocínio estruturado e velocidade no dia a dia.",
    },
    {
      level: "High",
      usage: "Planejamento detalhado e debugging complexo multi-arquivo.",
    },
    {
      level: "Extra (xhigh)",
      usage: "Disponível em Gemini 4 Neon e Hydrogen para máxima profundidade em problemas difíceis.",
    },
  ],
  nanoBanana: {
    name: "Nano Banana 2",
    description:
      "Modelo generativo visual integrado à stack do Antigravity (não selecionável manualmente) que cria mockups de UI, imagens para páginas web e diagramas de arquitetura quando o agente precisa gerar assets visuais.",
  },
} as const;

export const AI_MODELS: AIModelSpec[] = [
  // =========================================================================
  // FAMÍLIA GEMINI NO GOOGLE ANTIGRAVITY (GERAÇÃO 4 & ORCHESTRATOR)
  // =========================================================================
  {
    id: "antigravity-orchestrator",
    name: "Orchestrator (Antigravity)",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Automático (Planejador + Executor)",
    tierLabel: "Modo Dupla Inteligente • Padrão Recomendado",
    tagline:
      "Une um Planejador de fronteira (Neon, Carbon, Argon ou Opus 5.5) com um Executor ágil (Hydrogen ou Sonnet 5.5) na mesma resposta.",
    contextWindowLabel: "Multi-Modelo",
    costLabel: "$$ Otimizado",
    speedLabel: "Ágil + Preciso",
    summary:
      "Em vez de rodar um modelo pesado em cada passo simples, o Orchestrator explora e cria o plano em modo leitura com um modelo topo de linha, delega edições e builds para um executor rápido e devolve o controle ao planejador se surgir imprevisto.",
    melhorPara: [
      "Desenvolvimento diário de features completas e refatorações multi-arquivo",
      "Debugging onde o plano inicial pode precisar de ajustes após rodar testes",
      "Economizar cota de modelos Pro/Ultra mantendo qualidade de planejamento sênior",
      "Fluxos no Antigravity App, IDE e CLI (--model \"Orchestrator (Neon)\")",
    ],
    evitarQuando: [
      "Edições triviais de uma linha onde Gemini 4 Hydrogen direto já resolve",
      "Tarefas onde absolutamente cada micro-passo exige raciocínio único máximo",
    ],
    exemploRealDev:
      "Gemini 4 Carbon (ou Neon) planeja a arquitetura de autenticação e Gemini 4 Hydrogen edita os arquivos, roda `tsc` e verifica os testes automaticamente.",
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
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium (padrão) • High • Extra",
    tierLabel: "Antigravity Fronteira • Sweet Spot Pro/Ultra",
    tagline:
      "Modelo padrão no topo do seletor do Antigravity (Pro/Ultra/Enterprise), equilibrando edições interativas rápidas com raciocínio profundo.",
    contextWindowLabel: "512K tokens",
    costLabel: "$$$ Pro / Ultra",
    speedLabel: "Ágil / Ajustável",
    summary:
      "Projetado como o ponto de equilíbrio perfeito da geração Gemini 4 dentro do Antigravity. Suporta até 4 níveis de esforço (incluindo Extra / xhigh) e atua como Planejador padrão no modo Orchestrator.",
    melhorPara: [
      "Conversas novas no Antigravity para engenharia de software geral",
      "Alternar rapidamente entre edições ágeis (Low/Medium) e bugs difíceis (Extra)",
      "Atuar como Planejador padrão do Orchestrator em planos Pro e Ultra",
      "Projetos full-stack com uso intenso de ferramentas e subagentes",
    ],
    evitarQuando: [
      "Contas Free/Plus (não disponível — use Gemini 4 Hydrogen)",
      "Scripts triviais que não precisam de cota Pro/Ultra",
    ],
    exemploRealDev:
      "Usar Gemini 4 Neon (Medium) para construir um fluxo interativo completo ou subir para Extra (xhigh) ao investigar um bug complexo de estado.",
    metrics: {
      velocidade: 4,
      raciocinio: 5,
      economiaCusto: 3,
      multimodalidade: 5,
      janelaContexto: 4,
    },
  },
  {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium (padrão) • High",
    tierLabel: "Antigravity Arquitetura • Longo Horizonte",
    tagline:
      "Especialista em planejamento arquitetural profundo e refatorações massivas no Antigravity.",
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro / Enterprise",
    speedLabel: "Deliberado",
    summary:
      "Voltado para decisões estruturais de longo horizonte, grandes migrações e planejamento rigoroso. É também o Planejador oficial do Orchestrator no Gemini Enterprise.",
    melhorPara: [
      "Arquitetura de longo horizonte e planejamento de sistemas distribuídos",
      "Refatorações grandes cruzando múltiplos repositórios ou módulos",
      "Planejador oficial do Orchestrator no ambiente Gemini Enterprise",
      "Planos complexos antes de delegar execução para modelos mais rápidos",
    ],
    evitarQuando: [
      "Atualização simples de pacotes ou formatação de código",
      "Ajustes rápidos de CSS/UI onde Hydrogen ou Neon Low respondem bem antes",
    ],
    exemploRealDev:
      "Definir o plano completo de migração de um banco relacional em produção e orquestrar a execução passo a passo com o Hydrogen.",
    metrics: {
      velocidade: 3,
      raciocinio: 5,
      economiaCusto: 2,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-4-argon",
    name: "Gemini 4 Argon",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High",
    tierLabel: "Antigravity Engenharia Pesada & Segurança",
    tagline:
      "Focado em engenharia de software pesada, fluxos corporativos densos e cibersegurança.",
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro / Ultra",
    speedLabel: "Deliberado",
    summary:
      "Construído para cenários de fronteira que exigem máxima robustez técnica, auditoria de segurança, concorrência crítica e fluxos corporativos complexos dentro do Antigravity.",
    melhorPara: [
      "Análise de cibersegurança e revisão de vulnerabilidades críticas",
      "Caça a race conditions e falhas sutis de concorrência",
      "Workflows corporativos densos e sistemas de missão crítica",
      "Atuar como Planejador alternativo no Orchestrator (Pro/Ultra)",
    ],
    evitarQuando: [
      "Prototipagem rápida de interface ou tarefas cotidianas leves",
      "Orçamentos de cota apertados para tarefas simples",
    ],
    exemploRealDev:
      "Auditar autenticação OAuth, permissões multi-tenant e condições de corrida em filas assíncronas de pagamento.",
    metrics: {
      velocidade: 3,
      raciocinio: 5,
      economiaCusto: 2,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    family: "gemini",
    environment: "antigravity",
    thinkingLevels: "Low • Medium • High • Extra",
    tierLabel: "Antigravity Veloz • Todos os Planos + Executor",
    tagline:
      "O motor rápido disponível em todos os planos do Antigravity (inclusive Free) e Executor padrão do Orchestrator.",
    contextWindowLabel: "1M tokens",
    costLabel: "$ Econômico (Todos os Planos)",
    speedLabel: "Ultrarrápido",
    summary:
      "Otimizado para velocidade e tarefas cotidianas de manutenção que não precisam de uma fase separada de planejamento. Também executa edições, comandos e testes quando pareado no Orchestrator.",
    melhorPara: [
      "Manutenção diária: atualizar dependências, limpar código duplicado e boilerplate",
      "Escrever testes unitários para funções já bem definidas",
      "Executar planos criados por Neon/Carbon no modo Orchestrator",
      "Uso ilimitado/acessível em contas Free e Google AI Plus no Antigravity",
    ],
    evitarQuando: [
      "Desenhar arquiteturas distribuídas inéditas do zero sem um plano prévio",
      "Depurar bugs sistêmicos altamente ambíguos sozinho",
    ],
    exemploRealDev:
      "Criar testes unitários para 5 utilitários TypeScript, atualizar o README.md e rodar `npm run build` em segundos.",
    metrics: {
      velocidade: 5,
      raciocinio: 4,
      economiaCusto: 5,
      multimodalidade: 5,
      janelaContexto: 5,
    },
  },

  // =========================================================================
  // FAMÍLIA GEMINI (API GERAL & SÉRIE 3 NO ANTIGRAVITY)
  // =========================================================================
  {
    id: "gemini-flash",
    name: "Gemini Flash (3.8 / 3.7 Flash)",
    family: "gemini",
    environment: "both",
    tierLabel: "Agilidade Multimodal & Agentes",
    tagline:
      "Velocidade de ponta com multimodalidade nativa para API e seletor do Antigravity (Série 3).",
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Econômico",
    speedLabel: "Muito Rápido",
    summary:
      "Motor ágil que une alta velocidade, excelente capacidade de código e multimodalidade nativa (imagem, vídeo, áudio e PDFs). Presente tanto na API quanto no Antigravity (3.8 / 3.7 / 3.6 Flash).",
    melhorPara: [
      "Assistentes de IDE rápidos e agentes de execução de código",
      "Debugging visual: enviar print ou vídeo de UI quebrada junto ao código",
      "Decomposição rápida de estratégias e leitura de metadados no Antigravity",
      "Features em tempo real que exigem resposta rápida e inteligência",
    ],
    evitarQuando: [
      "Bugs matemáticos/algorítmicos raríssimos que pedem raciocínio máximo",
      "Tarefas puramente mecânicas em lote onde Flash-Lite já resolve",
    ],
    exemploRealDev:
      "Ler um vídeo curto de um bug de layout no celular + o arquivo CSS/TSX e propor a correção exata em segundos.",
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
    family: "gemini",
    environment: "both",
    tierLabel: "Raciocínio Máximo & Contexto Gigante",
    tagline:
      "Flagship para raciocínio estrutural, repositórios inteiros via API e Antigravity Enterprise.",
    contextWindowLabel: "1M+ tokens",
    costLabel: "$$$ Flagship",
    speedLabel: "Moderado",
    summary:
      "Projetado para raciocínio estrutural profundo, resolução de algoritmos complexos e compreensão simultânea de bases de código gigantescas e documentação extensa.",
    melhorPara: [
      "Ingerir repositórios completos + especificações técnicas em um único contexto",
      "Projetar arquiteturas complexas e resolver problemas algorítmicos difíceis",
      "Análise multimodal profunda de diagramas de sistema, vídeos e código",
      "Uso em integrações via API e ambientes Antigravity Enterprise",
    ],
    evitarQuando: [
      "Chamadas simples de classificação ou autocompletar de uma linha",
      "Operações simples de alto volume onde Flash ou Flash-Lite são suficientes",
    ],
    exemploRealDev:
      "Analisar dezenas de módulos de um monorepo junto com o diagrama de infraestrutura para identificar gargalos sistêmicos.",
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
    family: "gemini",
    environment: "api",
    tierLabel: "Throughput Máximo & Economia (API)",
    tagline: "O campeão de custo-eficiência do Google via API para escala massiva.",
    contextWindowLabel: "1M tokens",
    costLabel: "$ Ultrabaixo",
    speedLabel: "Instantâneo",
    summary:
      "Otimizado para máxima taxa de tokens por segundo e custo mínimo em APIs. Ideal quando sua aplicação precisa processar grandes volumes de texto, logs ou traduções em tempo real.",
    melhorPara: [
      "Processamento em massa de logs, telemetria e moderação de conteúdo",
      "Tradução rápida de interfaces e geração de metadados em lote",
      "Classificação e roteamento inicial de intenções de usuários",
      "Pipelines de dados onde cada fração de centavo por 1M tokens importa",
    ],
    evitarQuando: [
      "Decisões de arquitetura de software ou debugging complexo",
      "Escrever algoritmos críticos com múltiplas regras de negócio",
    ],
    exemploRealDev:
      "Classificar 100.000 feedbacks de usuários por hora em categorias de bug, elogio ou dúvida com resposta em milissegundos.",
    metrics: {
      velocidade: 5,
      raciocinio: 2,
      economiaCusto: 5,
      multimodalidade: 4,
      janelaContexto: 4,
    },
  },

  // =========================================================================
  // FAMÍLIA CLAUDE (ANTHROPIC + INTEGRADO NO ANTIGRAVITY)
  // =========================================================================
  {
    id: "claude-haiku",
    name: "Claude Haiku",
    family: "claude",
    environment: "api",
    tierLabel: "Velocidade & Alto Volume (API)",
    tagline: "O velocista econômico da Anthropic para tarefas bem delimitadas.",
    contextWindowLabel: "1M tokens",
    costLabel: "$ Baixíssimo",
    speedLabel: "Ultrarrápido",
    summary:
      "Projetado para latência mínima e alto volume em pipelines automatizados. Excelente como classificador, extrator de dados ou subagente que executa edições simples e bem definidas.",
    melhorPara: [
      "Triagem e classificação automática de logs de CI/CD e issues",
      "Extração estruturada de JSON a partir de textos curtos",
      "Scripts simples, regex e boilerplate repetitivo",
      "Subagentes rápidos em pipelines orquestrados",
    ],
    evitarQuando: [
      "Projetar arquitetura de microsserviços do zero",
      "Refatorar múltiplos arquivos legados fortemente acoplados",
    ],
    exemploRealDev:
      "Analisar 5.000 mensagens de erro por hora no pipeline de deploy e rotular se é falha de rede, banco ou sintaxe.",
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
    family: "claude",
    environment: "both",
    thinkingLevels: "Thinking integrado no Antigravity",
    tierLabel: "Equilíbrio Diário (API & Executor Antigravity)",
    tagline: "O padrão ouro diário da família Claude para código limpo e debugging.",
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Moderado",
    speedLabel: "Rápido",
    summary:
      "Combina excelente qualidade de código, raciocínio sólido e ótima velocidade. No Antigravity, aparece como Claude Sonnet 5.5 (thinking) e pode atuar como Executor rápido no Orchestrator.",
    melhorPara: [
      "Desenvolvimento diário de features em React, TypeScript, Python, etc.",
      "Debugging de stack traces e criação de testes unitários",
      "Documentação técnica clara e refatorações pontuais",
      "Atuar como Executor ágil em fluxos agênticos",
    ],
    evitarQuando: [
      "Micro-tarefas em escala de milhões de chamadas (Haiku sai bem mais barato)",
      "Problemas arquiteturais extremamente ambíguos que travam modelos médios",
    ],
    exemploRealDev:
      "Implementar um novo endpoint REST autenticado, criar os testes de integração e ajustar o componente frontend correspondente.",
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
    family: "claude",
    environment: "both",
    thinkingLevels: "Thinking integrado no Antigravity",
    tierLabel: "Raciocínio Profundo (API & Planejador Antigravity)",
    tagline: "O arquiteto sênior da Anthropic para problemas complexos e longos.",
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Premium",
    speedLabel: "Deliberado",
    summary:
      "Otimizado para raciocínio profundo, julgamento técnico rigoroso e loops agênticos de longo horizonte. No Antigravity, está disponível como Claude Opus 5.5 (thinking) e como Planejador no Orchestrator.",
    melhorPara: [
      "Planejamento de arquitetura distribuída e migrações de banco críticas",
      "Refatoração profunda de código legado com dependências ocultas",
      "Auditoria de segurança e caça a bugs de concorrência/race conditions",
      "Planejador estratégico em agentes autônomos complexos",
    ],
    evitarQuando: [
      "Autocompletar simples ou tarefas triviais de formatação",
      "Pipelines de altíssimo volume onde o orçamento de tokens é restrito",
    ],
    exemploRealDev:
      "Desacoplar um monolito de pagamentos legado em módulos testáveis preservando compatibilidade retroativa sem downtime.",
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
