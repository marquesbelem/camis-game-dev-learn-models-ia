import { LevelSpec, WorldSpec } from "@/types/game";

export const WORLDS_DATA: WorldSpec[] = [
  {
    id: "world-1",
    order: 1,
    title: "Mundo 1: A Base da Inteligência",
    description: "Entenda ML clássico, PLN e LLMs antes de escrever sua primeira chamada de API.",
    accentLabel: "Fundamentos",
  },
  {
    id: "world-2",
    order: 2,
    title: "Mundo 2: Superpoderes de Engenharia",
    description: "Monte pipelines reais de RAG e Agentes de IA passo a passo como no Lightbot.",
    accentLabel: "RAG & Agentes",
  },
  {
    id: "world-3",
    order: 3,
    title: "Mundo 3: Claude vs. Gemini na Prática",
    description: "Domine as diferenças entre Haiku, Sonnet, Opus e Flash-Lite, Flash e Pro.",
    accentLabel: "Modelos",
  },
  {
    id: "world-4",
    order: 4,
    title: "Mundo 4: Missões Boss de Arquitetura",
    description: "Desafios de produção combinando custo, escala, contexto e times multi-modelo.",
    accentLabel: "Arquitetura",
  },
];

export const LEVELS_DATA: LevelSpec[] = [
  // =========================================================================
  // MUNDO 1 — FUNDAMENTOS
  // =========================================================================
  {
    id: "m1-l1",
    worldId: "world-1",
    order: 1,
    title: "ML Clássico vs. Código Fixo vs. GenAI",
    subtitle: "Nem tudo precisa de um LLM!",
    type: "duel-choice",
    xpReward: 100,
    relatedConcepts: ["machine-learning", "gen-ai-llms"],
    briefing: {
      pillTitle: "Quando usar Machine Learning Clássico?",
      explanation:
        "Machine Learning (ML) aprende padrões em dados numéricos e históricos (tabelas, eventos) para prever probabilidades. Já a IA Generativa (LLMs) cria texto ou código novo, mas é muito mais lenta e cara por requisição.",
      keyTip: "Para prever números/fraudes em milissegundos a baixo custo, ML Clássico vence!",
    },
    scenario: {
      contextTitle: "Checkout de E-commerce em Black Friday",
      contextDescription:
        "Você precisa aprovar ou bloquear transações de cartão em tempo real analisando valor, horário, histórico do usuário e distância do IP. Qual abordagem escolher?",
      constraints: [
        { label: "Latência máxima", value: "< 15 ms" },
        { label: "Volume", value: "3.000 req/s" },
        { label: "Dados", value: "Tabela numérica" },
      ],
    },
    options: [
      {
        id: "ml-classic",
        label: "Modelo de Machine Learning Clássico",
        sublabel: "Treinado com histórico de fraudes (ex.: XGBoost / Random Forest)",
        familyTag: "concept",
        isOptimal: true,
        feedback:
          "Perfeito! Modelos de ML tabular avaliam dezenas de variáveis numéricas em poucos milissegundos e com custo mínimo, ideal para 3.000 req/s.",
        telemetry: {
          velocidade: "2 ms (Instantâneo)",
          custo: "Quase zero",
          qualidadeTecnica: "Alta precisão numérica",
          contexto: "Features tabulares",
        },
      },
      {
        id: "llm-opus",
        label: "Chamar Claude Opus ou Gemini Pro via API",
        sublabel: "Enviar o JSON da compra no prompt para o LLM julgar",
        familyTag: "concept",
        isOptimal: false,
        feedback:
          "Overkill caro e lento! LLMs levam centenas de milissegundos/segundos e custam muito mais por chamada para fazer o que um modelo de ML tabular faz melhor.",
        telemetry: {
          velocidade: "1.800 ms (Estourou SLA)",
          custo: "Altíssimo em escala",
          qualidadeTecnica: "Inadequado para 3k req/s",
          contexto: "Prompt textual",
        },
      },
      {
        id: "hardcoded-if",
        label: "Apenas regras fixas `if/else` no código",
        sublabel: "Bloquear qualquer compra acima de R$ 500 de madrugada",
        familyTag: "concept",
        isOptimal: false,
        isAcceptable: false,
        feedback:
          "Regras fixas rígidas bloqueiam clientes legítimos (falsos positivos) e fraudadores rapidamente aprendem a burlar o limite fixo.",
        telemetry: {
          velocidade: "0.1 ms",
          custo: "Zero",
          qualidadeTecnica: "Frágil e rígido",
          contexto: "Regras estáticas",
        },
      },
    ],
    takeaway:
      "Use Machine Learning clássico para previsões numéricas/tabulares de altíssima velocidade. Reserve LLMs para linguagem, código e raciocínio não estruturado.",
  },
  {
    id: "m1-l2",
    worldId: "world-1",
    order: 2,
    title: "PLN: Do Texto Humano aos Vetores",
    subtitle: "Como a máquina entende significado?",
    type: "duel-choice",
    xpReward: 110,
    relatedConcepts: ["pln"],
    briefing: {
      pillTitle: "Tokens e Embeddings no PLN",
      explanation:
        "Processamento de Linguagem Natural (PLN) transforma texto em tokens e embeddings (vetores numéricos). Frases com significados parecidos ficam próximas matematicamente, mesmo usando palavras diferentes.",
      keyTip: "Busca por palavra-chave exata falha com sinônimos; Embeddings resolvem por significado.",
    },
    scenario: {
      contextTitle: "Central de Ajuda Inteligente",
      contextDescription:
        "Um usuário busca por 'não consigo entrar na minha conta', mas o artigo da documentação se chama 'Redefinição de senha e login'. Como fazer a busca encontrar o artigo?",
      constraints: [
        { label: "Problema", value: "Sinônimos diferentes" },
        { label: "Base", value: "1.200 artigos" },
        { label: "Objetivo", value: "Busca por sentido" },
      ],
    },
    options: [
      {
        id: "embeddings-pln",
        label: "Embeddings de PLN + Busca Semântica",
        sublabel: "Converter perguntas e artigos em vetores e medir proximidade",
        familyTag: "concept",
        isOptimal: true,
        feedback:
          "Isso aí! Embeddings capturam o significado semântico: 'entrar na conta' e 'login/senha' ficam próximos no espaço vetorial.",
        telemetry: {
          velocidade: "25 ms",
          custo: "Muito baixo",
          qualidadeTecnica: "Entende sinônimos e contexto",
          contexto: "Vetores semânticos",
        },
      },
      {
        id: "sql-like",
        label: "Query SQL `WHERE texto LIKE '%entrar%'`",
        sublabel: "Busca literal por substring exata no banco",
        familyTag: "concept",
        isOptimal: false,
        feedback:
          "A busca literal não encontra o artigo porque a palavra 'entrar' não aparece no título 'Redefinição de senha e login'.",
        telemetry: {
          velocidade: "5 ms",
          custo: "Zero",
          qualidadeTecnica: "0 resultados úteis",
          contexto: "Texto literal",
        },
      },
    ],
    takeaway:
      "PLN transforma linguagem humana em vetores (embeddings) e estruturas (tokens/intenções), sendo a base da busca semântica e dos sistemas modernos de IA.",
  },
  {
    id: "m1-l3",
    worldId: "world-1",
    order: 3,
    title: "LLMs: Contexto, Temperatura e Alucinação",
    subtitle: "Controlando o cérebro da IA Generativa",
    type: "duel-choice",
    xpReward: 120,
    relatedConcepts: ["gen-ai-llms"],
    briefing: {
      pillTitle: "O que é Janela de Contexto e Alucinação?",
      explanation:
        "LLMs preveem o próximo token com base no que está na Janela de Contexto. Se você pede um dado que não está lá (ex.: uma biblioteca interna da sua empresa), o modelo pode 'alucinar' (inventar uma resposta plausível, mas falsa).",
      keyTip: "Para tarefas técnicas determinísticas, reduza a Temperatura e forneça o contexto real.",
    },
    scenario: {
      contextTitle: "Gerador de Código com SDK Interno",
      contextDescription:
        "Seu time pediu ao LLM para usar o SDK privado `@empresa/auth-v3` sem colar a documentação no prompt. O modelo inventou métodos que não existem! Como corrigir na raiz?",
      constraints: [
        { label: "Sintoma", value: "Métodos inventados" },
        { label: "Causa", value: "SDK privado inédito" },
        { label: "Meta", value: "Código compilável" },
      ],
    },
    options: [
      {
        id: "context-temp",
        label: "Injetar a documentação no Contexto + Temperatura baixa",
        sublabel: "Fornecer a API real do SDK no prompt e reduzir aleatoriedade",
        familyTag: "concept",
        isOptimal: true,
        feedback:
          "Exato! O LLM não adivinha APIs privadas. Ao colocar as assinaturas reais na janela de contexto e manter temperatura baixa, a alucinação despenca.",
        telemetry: {
          velocidade: "1.2 s",
          custo: "Controlado",
          qualidadeTecnica: "Código fiel ao SDK real",
          contexto: "Docs no prompt",
        },
      },
      {
        id: "high-temp",
        label: "Aumentar a Temperatura para 1.0 e pedir 'seja criativo'",
        sublabel: "Dar mais liberdade probabilística ao modelo",
        familyTag: "concept",
        isOptimal: false,
        feedback:
          "Temperatura alta aumenta a criatividade e também o risco de o modelo inventar nomes de funções ainda mais fictícios!",
        telemetry: {
          velocidade: "1.2 s",
          custo: "Igual",
          qualidadeTecnica: "Mais alucinações",
          contexto: "Sem referência real",
        },
      },
    ],
    takeaway:
      "LLMs não são bancos de dados infalíveis. Contexto claro + temperatura baixa reduzem drasticamente alucinações em código.",
  },

  // =========================================================================
  // MUNDO 2 — PIPELINES (ESTILO LIGHTBOT)
  // =========================================================================
  {
    id: "m2-l1",
    worldId: "world-2",
    order: 4,
    title: "Construindo um Pipeline RAG",
    subtitle: "Desafio Lightbot: ordene os blocos do fluxo!",
    type: "pipeline-builder",
    xpReward: 150,
    relatedConcepts: ["rag", "pln"],
    briefing: {
      pillTitle: "Como funciona o RAG passo a passo?",
      explanation:
        "RAG (Retrieval-Augmented Generation) evita que o modelo chute respostas sobre seus documentos privados. Primeiro indexamos/buscamos os trechos certos via embeddings, depois entregamos esses trechos ao LLM.",
      keyTip: "Ordem lógica: Pergunta -> Embedding -> Busca Vetorial -> Prompt + LLM.",
    },
    scenario: {
      contextTitle: "Bot de Onboarding da Engenharia",
      contextDescription:
        "Monte na ordem exata o pipeline que recebe a dúvida do dev júnior sobre a arquitetura da empresa e responde citando a wiki oficial.",
      constraints: [
        { label: "Etapas", value: "4 blocos em ordem" },
        { label: "Fonte", value: "Wiki interna (PDFs)" },
        { label: "Meta", value: "Zero chute" },
      ],
    },
    pipelineBlocks: [
      {
        id: "llm-answer",
        label: "LLM gera resposta com fontes",
        role: "Recebe Pergunta + Trechos recuperados e redige a resposta",
        icon: "✨",
      },
      {
        id: "embed-query",
        label: "Converter pergunta em Embedding",
        role: "Transforma o texto da dúvida em vetor numérico (PLN)",
        icon: "🧩",
      },
      {
        id: "user-query",
        label: "Receber dúvida do usuário",
        role: "Entrada inicial no chat de suporte interno",
        icon: "💬",
      },
      {
        id: "vector-search",
        label: "Buscar Top-K trechos no Banco Vetorial",
        role: "Recupera os parágrafos mais relevantes da wiki",
        icon: "🔍",
      },
    ],
    correctPipelineOrder: ["user-query", "embed-query", "vector-search", "llm-answer"],
    pipelineSuccessFeedback:
      "Pipeline RAG executado com sucesso! A dúvida virou vetor, recuperou os trechos exatos no banco vetorial e só então o LLM gerou a resposta fundamentada.",
    takeaway:
      "RAG = Recuperar primeiro, Gerar depois. Sem a etapa de busca semântica antes do LLM, o modelo responderia sem consultar sua base privada.",
  },
  {
    id: "m2-l2",
    worldId: "world-2",
    order: 5,
    title: "Loop de um Agente de IA Autônomo",
    subtitle: "Desafio Lightbot: dê 'mãos' ao modelo!",
    type: "pipeline-builder",
    xpReward: 160,
    relatedConcepts: ["ai-agents"],
    briefing: {
      pillTitle: "Chatbot Passivo vs. Agente de IA",
      explanation:
        "Um Agente de IA não para na primeira resposta: ele planeja, chama uma ferramenta real (Tool como terminal, leitor de arquivo ou API), observa o retorno e se auto-corrige se o teste falhar.",
      keyTip: "O segredo do Agente é o ciclo: Planejar -> Executar Tool -> Observar -> Corrigir.",
    },
    scenario: {
      contextTitle: "Agente Corretor de Testes Quebrados",
      contextDescription:
        "Ordene os 4 passos do loop agêntico para corrigir um teste unitário que falhou no repositório.",
      constraints: [
        { label: "Etapas", value: "4 blocos em ordem" },
        { label: "Ferramenta", value: "Terminal + Editor" },
        { label: "Meta", value: "Teste verde" },
      ],
    },
    pipelineBlocks: [
      {
        id: "observe-fix",
        label: "Observar saída do teste e ajustar",
        role: "Lê o erro real ou confirma que tudo passou",
        icon: "🔄",
      },
      {
        id: "plan-step",
        label: "Planejar hipótese e leitura do erro",
        role: "O LLM analisa a task e decide qual arquivo inspecionar",
        icon: "🧭",
      },
      {
        id: "run-tests",
        label: "Chamar Tool: rodar `npm test`",
        role: "Executa os testes reais no ambiente após a edição",
        icon: "🧪",
      },
      {
        id: "edit-tool",
        label: "Chamar Tool: editar código-fonte",
        role: "Aplica a correção proposta no arquivo alvo",
        icon: "🛠️",
      },
    ],
    correctPipelineOrder: ["plan-step", "edit-tool", "run-tests", "observe-fix"],
    pipelineSuccessFeedback:
      "Loop Agêntico validado! O agente planejou, agiu com ferramentas reais (edição + terminal) e observou o resultado antes de finalizar.",
    takeaway:
      "Agentes de IA combinam raciocínio de LLM com chamadas de ferramentas (Tools) e feedback do ambiente real em loop.",
  },

  // =========================================================================
  // MUNDO 3 — CLAUDE VS GEMINI NA PRÁTICA
  // =========================================================================
  {
    id: "m3-l1",
    worldId: "world-3",
    order: 6,
    title: "Conhecendo a Família Claude",
    subtitle: "Haiku vs. Sonnet vs. Opus",
    type: "model-router",
    xpReward: 150,
    relatedConcepts: ["gen-ai-llms"],
    relatedModels: ["claude-haiku", "claude-sonnet", "claude-opus"],
    briefing: {
      pillTitle: "A escada da Anthropic: Haiku → Sonnet → Opus",
      explanation:
        "Na família Claude, os três tiers compartilham ótima compreensão de código, mas têm papéis distintos: Haiku (velocidade e alto volume), Sonnet (equilíbrio diário) e Opus (raciocínio profundo e arquitetura pesada).",
      keyTip: "Não pague preço de Opus para tarefas de classificação que o Haiku resolve em milissegundos!",
    },
    scenario: {
      contextTitle: "Triagem Automática de 10.000 Issues/Dia",
      contextDescription:
        "Um repositório open-source gigante precisa classificar automaticamente cada nova issue em 'bug', 'dúvida' ou 'feature' e extrair o sistema operacional citado.",
      constraints: [
        { label: "Volume", value: "10.000/dia" },
        { label: "Complexidade", value: "Baixa (triagem)" },
        { label: "Orçamento", value: "Econômico" },
      ],
    },
    options: [
      {
        id: "opt-haiku",
        modelId: "claude-haiku",
        label: "Claude Haiku",
        sublabel: "Tier rápido e econômico da Anthropic",
        familyTag: "claude",
        isOptimal: true,
        feedback:
          "Na mosca! O Claude Haiku foi feito exatamente para classificação de alto volume e extração estruturada com latência baixíssima e custo mínimo.",
        telemetry: {
          velocidade: "~350 ms",
          custo: "Econômico ($)",
          qualidadeTecnica: "99% precisão na triagem",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-sonnet",
        modelId: "claude-sonnet",
        label: "Claude Sonnet",
        sublabel: "Equilíbrio para coding diário",
        familyTag: "claude",
        isOptimal: false,
        isAcceptable: true,
        feedback:
          "Funciona muito bem, mas é mais caro e um pouco mais lento que o necessário para uma simples rotulagem de issues.",
        telemetry: {
          velocidade: "~900 ms",
          custo: "Moderado ($$)",
          qualidadeTecnica: "Excelente, mas superdimensionado",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-opus",
        modelId: "claude-opus",
        label: "Claude Opus",
        sublabel: "Raciocínio profundo e arquitetura",
        familyTag: "claude",
        isOptimal: false,
        feedback:
          "Desperdício de orçamento! O Opus brilha em refatoração arquitetural e lógica densa, não para classificar 10.000 tags simples.",
        telemetry: {
          velocidade: "~2.5 s",
          custo: "Elevado ($$$)",
          qualidadeTecnica: "Overkill extremo",
          contexto: "1M tokens",
        },
      },
    ],
    takeaway:
      "Na família Claude: Haiku = triagem/alto volume; Sonnet = desenvolvimento diário; Opus = arquitetura complexa e raciocínio profundo.",
  },
  {
    id: "m3-l2",
    worldId: "world-3",
    order: 7,
    title: "Conhecendo a Família Gemini",
    subtitle: "Flash-Lite vs. Flash vs. Pro",
    type: "model-router",
    xpReward: 150,
    relatedConcepts: ["gen-ai-llms"],
    relatedModels: ["gemini-flash-lite", "gemini-flash", "gemini-pro"],
    briefing: {
      pillTitle: "A escada do Google: Flash-Lite → Flash → Pro",
      explanation:
        "No ecossistema Gemini, o Flash-Lite entrega máximo throughput e menor custo; o Flash é o motor ágil multimodal para coding e agentes diários; e o Pro entrega raciocínio máximo com janela massiva de contexto.",
      keyTip: "Precisa analisar um monorepo inteiro + especificações de uma só vez? Gemini Pro!",
    },
    scenario: {
      contextTitle: "Auditoria Sistêmica de Monorepo Gigante",
      contextDescription:
        "Você precisa carregar 80 arquivos de backend, o schema SQL completo e a especificação da API para encontrar falhas lógicas cruzadas entre serviços.",
      constraints: [
        { label: "Contexto", value: "~450.000 tokens" },
        { label: "Profundidade", value: "Raciocínio crítico" },
        { label: "Latência", value: "Pode esperar alguns s" },
      ],
    },
    options: [
      {
        id: "opt-g-pro",
        modelId: "gemini-pro",
        label: "Gemini Pro",
        sublabel: "Raciocínio flagship + contexto massivo",
        familyTag: "gemini",
        isOptimal: true,
        feedback:
          "Escolha certeira! O Gemini Pro combina janela de contexto gigante (1M+ tokens) com raciocínio profundo para cruzar regras entre dezenas de arquivos.",
        telemetry: {
          velocidade: "Moderada",
          custo: "Flagship ($$$)",
          qualidadeTecnica: "Análise sistêmica profunda",
          contexto: "1M+ tokens",
        },
      },
      {
        id: "opt-g-flash",
        modelId: "gemini-flash",
        label: "Gemini Flash",
        sublabel: "Motor ágil multimodal do dia a dia",
        familyTag: "gemini",
        isOptimal: false,
        isAcceptable: true,
        feedback:
          "O Flash também suporta 1M tokens e é ótimo para o dia a dia, mas em falhas lógicas cruzadas muito sutis o Pro entrega mais profundidade.",
        telemetry: {
          velocidade: "Muito rápida",
          custo: "Econômico ($$)",
          qualidadeTecnica: "Boa, porém menos profunda",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-g-lite",
        modelId: "gemini-flash-lite",
        label: "Gemini Flash-Lite",
        sublabel: "Throughput máximo e menor custo",
        familyTag: "gemini",
        isOptimal: false,
        feedback:
          "Flash-Lite prioriza velocidade e custo em tarefas simples; para auditoria lógica de 80 arquivos interligados, ele perde nuances críticas.",
        telemetry: {
          velocidade: "Instantânea",
          custo: "Ultrabaixo ($)",
          qualidadeTecnica: "Raso para arquitetura",
          contexto: "1M tokens",
        },
      },
    ],
    takeaway:
      "Na família Gemini: Flash-Lite = escala/custo mínimo; Flash = agilidade multimodal e código diário; Pro = raciocínio máximo em contextos gigantes.",
  },
  {
    id: "m3-l3",
    worldId: "world-3",
    order: 8,
    title: "Dia a Dia na IDE: Sonnet vs. Flash",
    subtitle: "Os campeões do desenvolvimento cotidiano",
    type: "duel-choice",
    xpReward: 160,
    relatedConcepts: ["gen-ai-llms", "ai-agents"],
    relatedModels: ["claude-sonnet", "gemini-flash", "claude-opus"],
    briefing: {
      pillTitle: "Equivalência entre Claude e Gemini no dia a dia",
      explanation:
        "Para 80% do trabalho diário (criar componentes, escrever testes, corrigir bugs comuns), você não precisa dos modelos mais caros. Claude Sonnet e Gemini Flash são os equivalentes de produtividade diária.",
      keyTip: "Sonnet = precisão cirúrgica em código; Gemini Flash = velocidade + multimodalidade com ótimo custo.",
    },
    scenario: {
      contextTitle: "Sprint de Produto: 12 Features + Testes",
      contextDescription:
        "Sua equipe está construindo telas React, endpoints REST e testes unitários em ritmo ágil durante a sprint. Qual dupla de tiers é a mais recomendada?",
      constraints: [
        { label: "Frequência", value: "Centenas de prompts/dia" },
        { label: "Meta", value: "Agilidade + Código limpo" },
        { label: "Orçamento", value: "Sustentável" },
      ],
    },
    options: [
      {
        id: "opt-daily-duo",
        modelId: "claude-sonnet",
        label: "Claude Sonnet ou Gemini Flash",
        sublabel: "Os 'Workhorses' equilibrados de cada família",
        familyTag: "hybrid",
        isOptimal: true,
        feedback:
          "Perfeito! Claude Sonnet (código limpo e refinado) e Gemini Flash (velocidade extrema + custo menor + multimodal) são os motores ideais da sprint diária.",
        telemetry: {
          velocidade: "Rápida / Muito rápida",
          custo: "Equilibrado ($$)",
          qualidadeTecnica: "Ótima para features e testes",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-always-opus",
        modelId: "claude-opus",
        label: "Usar apenas Claude Opus para tudo",
        sublabel: "Máximo poder até para gerar CSS simples",
        familyTag: "claude",
        isOptimal: false,
        feedback:
          "Usar o modelo flagship para tarefas rotineiras deixa a IDE mais lenta e multiplica a fatura da API sem ganho proporcional.",
        telemetry: {
          velocidade: "Mais lenta",
          custo: "Muito alto ($$$)",
          qualidadeTecnica: "Desnecessário para rotina",
          contexto: "1M tokens",
        },
      },
    ],
    takeaway:
      "Claude Sonnet e Gemini Flash são os modelos padrão para desenvolvimento diário. Suba para Opus/Pro apenas quando o problema exigir.",
  },
  {
    id: "m3-l4",
    worldId: "world-3",
    order: 9,
    title: "Bug Visual no Mobile: Multimodalidade",
    subtitle: "Quando a IA precisa 'ver' um vídeo ou print",
    type: "model-router",
    xpReward: 170,
    relatedConcepts: ["gen-ai-llms"],
    relatedModels: ["gemini-flash", "claude-haiku", "gemini-flash-lite"],
    briefing: {
      pillTitle: "O diferencial Multimodal do Gemini",
      explanation:
        "Embora Claude e Gemini leiam imagens, a família Gemini foi projetada de forma nativamente multimodal (texto, imagem, vídeo e áudio no mesmo fluxo), tornando o Gemini Flash imbatível para depurar gravações de tela e UIs.",
      keyTip: "Gravação de vídeo de bug + arquivo TSX/CSS? Gemini Flash resolve rápido!",
    },
    scenario: {
      contextTitle: "Animação Quebrada no iOS Safari",
      contextDescription:
        "O QA gravou um vídeo de 20 segundos mostrando um modal piscando no celular e anexou o componente React. Qual modelo analisa vídeo + código nativamente com mais agilidade?",
      constraints: [
        { label: "Entrada", value: "Vídeo MP4 + TSX" },
        { label: "Prazo", value: "Correção rápida" },
        { label: "Foco", value: "Multimodalidade" },
      ],
    },
    options: [
      {
        id: "opt-flash-mm",
        modelId: "gemini-flash",
        label: "Gemini Flash",
        sublabel: "Multimodalidade nativa (vídeo + imagem + código) e alta velocidade",
        familyTag: "gemini",
        isOptimal: true,
        feedback:
          "Excelente! O Gemini Flash processa o vídeo quadro a quadro junto com o código TSX em segundos, identificando exatamente em qual transição o modal pisca.",
        telemetry: {
          velocidade: "Muito rápida",
          custo: "Econômico ($$)",
          qualidadeTecnica: "Leitura nativa de vídeo + código",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-haiku-mm",
        modelId: "claude-haiku",
        label: "Claude Haiku",
        sublabel: "Focado em texto/código leve e classificação",
        familyTag: "claude",
        isOptimal: false,
        feedback:
          "O Haiku não processa vídeo nativamente e tem raciocínio limitado para cruzar animações visuais com CSS complexo.",
        telemetry: {
          velocidade: "Rápida",
          custo: "Baixo ($)",
          qualidadeTecnica: "Sem suporte nativo a vídeo",
          contexto: "Texto/Imagem",
        },
      },
    ],
    takeaway:
      "Quando o fluxo envolve vídeo, áudio, PDFs visuais pesados e código juntos, Gemini Flash e Gemini Pro levam vantagem pela multimodalidade nativa.",
  },
  {
    id: "m3-l5",
    worldId: "world-3",
    order: 10,
    title: "Refatoração Pesada de Sistema Legado",
    subtitle: "Quando pagar pelo tier máximo compensa",
    type: "model-router",
    xpReward: 180,
    relatedConcepts: ["ai-agents", "gen-ai-llms"],
    relatedModels: ["claude-opus", "gemini-pro", "gemini-flash-lite"],
    briefing: {
      pillTitle: "Onde Claude Opus e Gemini Pro brilham",
      explanation:
        "Em refatorações críticas com regras financeiras, concorrência e dezenas de dependências ocultas, um erro sutil custa muito mais caro do que alguns centavos a mais em tokens.",
      keyTip: "Claude Opus é referência em loops agênticos de refactoring; Gemini Pro em raciocínio sobre bases inteiras.",
    },
    scenario: {
      contextTitle: "Migração de Motor de Pagamentos",
      contextDescription:
        "Um agente autônomo precisa planejar e refatorar 18 arquivos acoplados de cobrança recorrente garantindo idempotência e zero regressão.",
      constraints: [
        { label: "Risco", value: "Crítico (Financeiro)" },
        { label: "Escopo", value: "18 arquivos acoplados" },
        { label: "Prioridade", value: "Máxima precisão" },
      ],
    },
    options: [
      {
        id: "opt-opus-refactor",
        modelId: "claude-opus",
        label: "Claude Opus (ou Gemini Pro)",
        sublabel: "Tiers de raciocínio profundo para engenharia crítica",
        familyTag: "claude",
        isOptimal: true,
        feedback:
          "Decisão de Engenheiro Sênior! Claude Opus (especialmente em loops agênticos de código) e Gemini Pro mantêm coerência lógica entre todos os 18 arquivos.",
        telemetry: {
          velocidade: "Deliberada",
          custo: "Premium ($$$)",
          qualidadeTecnica: "Máxima segurança lógica",
          contexto: "1M+ tokens",
        },
      },
      {
        id: "opt-lite-refactor",
        modelId: "gemini-flash-lite",
        label: "Gemini Flash-Lite",
        sublabel: "Foco em economia máxima",
        familyTag: "gemini",
        isOptimal: false,
        feedback:
          "Economizar tokens aqui é uma armadilha: modelos leves tendem a quebrar contratos implícitos entre módulos financeiros.",
        telemetry: {
          velocidade: "Instantânea",
          custo: "Ultrabaixo ($)",
          qualidadeTecnica: "Alto risco de regressão",
          contexto: "1M tokens",
        },
      },
    ],
    takeaway:
      "Em tarefas de alto risco lógico e múltiplos arquivos acoplados, invista em Claude Opus ou Gemini Pro.",
  },
  {
    id: "m3-l6",
    worldId: "world-3",
    order: 11,
    title: "Escala Massiva no CI/CD",
    subtitle: "Salvando o orçamento da empresa",
    type: "model-router",
    xpReward: 180,
    relatedConcepts: ["pln", "gen-ai-llms"],
    relatedModels: ["gemini-flash-lite", "claude-haiku", "gemini-pro"],
    briefing: {
      pillTitle: "Economia em escala: Flash-Lite & Haiku",
      explanation:
        "Quando um pipeline roda milhares de vezes por hora (resumo de logs, tradução de strings i18n, extração de metadados), a diferença de preço por milhão de tokens entre um modelo Lite/Haiku e um modelo Pro/Opus chega a 20x–40x!",
      keyTip: "Alto volume + tarefa simples = Gemini Flash-Lite ou Claude Haiku.",
    },
    scenario: {
      contextTitle: "Pipeline de Logs de Microsserviços",
      contextDescription:
        "Você precisa resumir 200.000 linhas de logs de erro por dia em mensagens curtas para o canal de alertas do Slack.",
      constraints: [
        { label: "Volume", value: "200k linhas/dia" },
        { label: "Tarefa", value: "Extrair causa + resumir" },
        { label: "Orçamento", value: "Ultra enxuto" },
      ],
    },
    options: [
      {
        id: "opt-lite-haiku",
        modelId: "gemini-flash-lite",
        label: "Gemini Flash-Lite (ou Claude Haiku)",
        sublabel: "Custo mínimo e resposta quase instantânea",
        familyTag: "gemini",
        isOptimal: true,
        feedback:
          "Perfeito! Tanto Gemini Flash-Lite quanto Claude Haiku entregam resumos limpos de logs com uma fração mínima do custo dos modelos maiores.",
        telemetry: {
          velocidade: "Instantânea",
          custo: "Ultrabaixo ($)",
          qualidadeTecnica: "Ideal para logs e extração",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-pro-logs",
        modelId: "gemini-pro",
        label: "Gemini Pro",
        sublabel: "Flagship de raciocínio profundo",
        familyTag: "gemini",
        isOptimal: false,
        feedback:
          "A conta da nuvem vai explodir no fim do mês! Não é necessário raciocínio de nível arquitetural apenas para formatar alertas de log.",
        telemetry: {
          velocidade: "Moderada",
          custo: "Muito alto em 200k/dia",
          qualidadeTecnica: "Superdimensionado",
          contexto: "1M+ tokens",
        },
      },
    ],
    takeaway:
      "Para automações de alto volume e baixa complexidade, Gemini Flash-Lite e Claude Haiku são essenciais para manter o produto financeiramente viável.",
  },
  {
    id: "m3-l7",
    worldId: "world-3",
    order: 12,
    title: "Gemini 4 no Antigravity: Elementos Químicos",
    subtitle: "Hydrogen vs. Neon vs. Carbon vs. Argon",
    type: "model-router",
    xpReward: 190,
    relatedConcepts: ["gen-ai-llms", "ai-agents"],
    relatedModels: [
      "gemini-4-hydrogen",
      "gemini-4-neon",
      "gemini-4-carbon",
      "gemini-4-argon",
    ],
    briefing: {
      pillTitle: "Entendendo os Gemini 4 dentro do Google Antigravity",
      explanation:
        "No seletor do Antigravity, a geração Gemini 4 usa nomes de elementos: Hydrogen (velocidade e manutenção diária em todos os planos), Neon (sweet spot de até 512K com nível Extra), Carbon (arquitetura de longo horizonte) e Argon (engenharia pesada e segurança).",
      keyTip: "Manutenção rápida e testes unitários simples? Gemini 4 Hydrogen resolve sem gastar cota pesada!",
    },
    scenario: {
      contextTitle: "Sprint Rápida no Antigravity IDE",
      contextDescription:
        "Você precisa atualizar 4 pacotes no package.json, gerar testes unitários para funções puras já prontas e limpar imports não usados — tudo com resposta rápida sem fase de planejamento pesada.",
      constraints: [
        { label: "Ambiente", value: "Antigravity IDE" },
        { label: "Tarefa", value: "Manutenção + Testes" },
        { label: "Prioridade", value: "Velocidade e Cota" },
      ],
    },
    options: [
      {
        id: "opt-ag-hydrogen",
        modelId: "gemini-4-hydrogen",
        label: "Gemini 4 Hydrogen",
        sublabel: "Velocidade diária, todos os planos e Executor padrão",
        familyTag: "gemini",
        isOptimal: true,
        feedback:
          "Perfeito! Gemini 4 Hydrogen foi criado exatamente para manutenção cotidiana, boilerplate e testes unitários rápidos sem desperdiçar cota de planejamento.",
        telemetry: {
          velocidade: "Ultrarrápida",
          custo: "Disponível em todos os planos",
          qualidadeTecnica: "Ótima para tasks bem definidas",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-ag-carbon",
        modelId: "gemini-4-carbon",
        label: "Gemini 4 Carbon (High)",
        sublabel: "Arquitetura de longo horizonte e grandes migrações",
        familyTag: "gemini",
        isOptimal: false,
        feedback:
          "Superdimensionado! Carbon (High) consome mais cota e tempo pensando em arquitetura quando você só queria atualizar pacotes e gerar testes simples.",
        telemetry: {
          velocidade: "Deliberada",
          custo: "Consumo alto de cota Pro",
          qualidadeTecnica: "Overkill para manutenção",
          contexto: "1M tokens",
        },
      },
      {
        id: "opt-ag-argon",
        modelId: "gemini-4-argon",
        label: "Gemini 4 Argon (High)",
        sublabel: "Engenharia pesada e auditoria de segurança",
        familyTag: "gemini",
        isOptimal: false,
        feedback:
          "Argon brilha em segurança crítica e race conditions complexas, não em limpeza simples de imports e dependências.",
        telemetry: {
          velocidade: "Deliberada",
          custo: "Consumo alto de cota Pro",
          qualidadeTecnica: "Overkill extremo",
          contexto: "1M tokens",
        },
      },
    ],
    takeaway:
      "No Antigravity: Hydrogen = velocidade diária e execução; Neon = equilíbrio geral (até Extra); Carbon = arquitetura longa; Argon = engenharia pesada e segurança.",
  },

  // =========================================================================
  // MUNDO 4 — MISSÕES BOSS DE ARQUITETURA
  // =========================================================================
  {
    id: "m4-l1",
    worldId: "world-4",
    order: 13,
    title: "Boss 1: RAG vs. Janela de 1M Tokens",
    subtitle: "Decisão clássica de Arquitetura em Produção",
    type: "duel-choice",
    xpReward: 200,
    relatedConcepts: ["rag", "gen-ai-llms"],
    briefing: {
      pillTitle: "Se cabe em 1M tokens, por que ainda existe RAG?",
      explanation:
        "Mesmo com modelos como Gemini e Claude aceitando 1M de tokens, enviar 500 mil tokens em TODA pergunta de 50.000 usuários gera latência alta e custo gigantesco. O RAG recupera apenas os 3KB necessários!",
      keyTip: "Contexto gigante = análise pontual de repositório inteiro. RAG = consultas frequentes em escala sobre bases vivas.",
    },
    scenario: {
      contextTitle: "Copiloto de Suporte para 50.000 Usuários",
      contextDescription:
        "Sua base de manuais tem 600 páginas (atualizadas toda semana) e recebe 100.000 perguntas por dia. O que colocar em produção?",
      constraints: [
        { label: "Tráfego", value: "100k perguntas/dia" },
        { label: "Base", value: "600 págs dinâmicas" },
        { label: "SLA", value: "< 2s de resposta" },
      ],
    },
    options: [
      {
        id: "opt-rag-prod",
        label: "Pipeline RAG + Modelo Ágil (Flash / Haiku / Sonnet)",
        sublabel: "Buscar só os trechos relevantes no banco vetorial e gerar",
        familyTag: "hybrid",
        isOptimal: true,
        feedback:
          "Arquitetura de nível Staff! O RAG reduz cada prompt de 400k tokens para ~2k tokens, derrubando o custo em mais de 95% e mantendo a resposta rápida.",
        telemetry: {
          velocidade: "< 1.2 s",
          custo: "95% mais barato",
          qualidadeTecnica: "Cita fontes atualizadas",
          contexto: "Apenas Top-K chunks",
        },
      },
      {
        id: "opt-stuff-1m",
        label: "Colar as 600 páginas inteiras em toda chamada",
        sublabel: "Aproveitar a janela de 1M tokens em 100k requisições/dia",
        familyTag: "concept",
        isOptimal: false,
        feedback:
          "Mesmo com cache de contexto, enviar centenas de milhares de tokens em todo chat simples aumenta latência e custo desnecessariamente.",
        telemetry: {
          velocidade: "6s - 12s",
          custo: "Inviável em escala",
          qualidadeTecnica: "Risco de 'lost in the middle'",
          contexto: "400k+ tokens/chamada",
        },
      },
    ],
    takeaway:
      "Janela de 1M tokens não substitui o RAG em produção de alto tráfego; os dois se complementam conforme frequência e escala.",
  },
  {
    id: "m4-l2",
    worldId: "world-4",
    order: 14,
    title: "Boss 2: Code Review & Segurança Híbrida",
    subtitle: "Unindo velocidade e profundidade",
    type: "pipeline-builder",
    xpReward: 220,
    relatedConcepts: ["ai-agents", "rag"],
    relatedModels: ["gemini-flash-lite", "claude-opus"],
    briefing: {
      pillTitle: "Arquitetura em Camadas (Cascading Models)",
      explanation:
        "Sistemas profissionais não usam um único modelo para tudo: filtram o óbvio com modelos baratos (Haiku / Flash-Lite) e acionam modelos profundos (Opus / Pro) só nos trechos críticos.",
      keyTip: "Filtre barato primeiro, aprofunde só onde há risco!",
    },
    scenario: {
      contextTitle: "Esteira de Pull Requests Segura",
      contextDescription:
        "Monte a ordem ideal de um revisor automático de PRs que economiza tokens e garante segurança máxima em alterações sensíveis.",
      constraints: [
        { label: "Etapas", value: "4 blocos em ordem" },
        { label: "Meta", value: "Economia + Segurança" },
        { label: "Padrão", value: "Multi-Modelo" },
      ],
    },
    pipelineBlocks: [
      {
        id: "deep-audit",
        label: "Claude Opus / Gemini Pro audita arquivos críticos",
        role: "Analisa apenas PRs marcados como risco de auth/pagamento",
        icon: "🛡️",
      },
      {
        id: "pr-opened",
        label: "Webhook: Pull Request aberto",
        role: "Captura o diff e lista de arquivos modificados",
        icon: "🔀",
      },
      {
        id: "fast-triage",
        label: "Haiku / Flash-Lite faz triagem de risco",
        role: "Classifica se é apenas CSS/docs ou código sensível",
        icon: "⚡",
      },
      {
        id: "post-comment",
        label: "Publicar revisão acionável no PR",
        role: "Entrega feedback claro para o dev corrigir antes do merge",
        icon: "💬",
      },
    ],
    correctPipelineOrder: ["pr-opened", "fast-triage", "deep-audit", "post-comment"],
    pipelineSuccessFeedback:
      "Esteira Multi-Modelo aprovada! Você economizou tokens filtrando PRs triviais com Haiku/Flash-Lite e reservou Opus/Pro para segurança real.",
    takeaway:
      "Roteamento em camadas (Triagem leve -> Auditoria profunda) entrega qualidade de modelo flagship com custo médio próximo ao dos modelos econômicos.",
  },
  {
    id: "m4-l4",
    worldId: "world-4",
    order: 15,
    title: "Boss 3: Modo Orchestrator no Antigravity",
    subtitle: "Desafio Lightbot: sincronize Planejador e Executor!",
    type: "pipeline-builder",
    xpReward: 240,
    relatedConcepts: ["ai-agents", "gen-ai-llms"],
    relatedModels: ["antigravity-orchestrator", "gemini-4-neon", "gemini-4-carbon", "gemini-4-hydrogen"],
    briefing: {
      pillTitle: "Como funciona o Orchestrator dentro do Antigravity?",
      explanation:
        "O Orchestrator não é um roteador simples: na mesma conversa, um Planejador (Gemini 4 Neon, Carbon, Argon ou Claude Opus 5.5) explora em leitura e escreve o plano; um Executor rápido (Gemini 4 Hydrogen ou Claude Sonnet 5.5) edita e testa; e se algo falhar duas vezes, devolve ao Planejador.",
      keyTip: "Planejador explora/planeja -> Executor codifica/testa -> Imprevisto volta ao Planejador -> Planejador revisa e fecha.",
    },
    scenario: {
      contextTitle: "Feature Full-Stack no Antigravity",
      contextDescription:
        "Ordene os 4 passos exatos de como o Orchestrator coordena Gemini 4 Neon/Carbon e Gemini 4 Hydrogen dentro de uma única tarefa!",
      constraints: [
        { label: "Etapas", value: "4 blocos em ordem" },
        { label: "Modo", value: "Orchestrator" },
        { label: "Ambiente", value: "Antigravity" },
      ],
    },
    pipelineBlocks: [
      {
        id: "orch-review",
        label: "Planejador revisa o resultado e conclui",
        role: "Valida o que foi entregue contra o plano inicial",
        icon: "✅",
      },
      {
        id: "orch-plan",
        label: "Planejador (Neon/Carbon) lê e cria o plano",
        role: "Fase read-only para investigar o código e traçar a rota",
        icon: "🧭",
      },
      {
        id: "orch-handoff",
        label: "Imprevisto? Devolve ao Planejador",
        role: "Se uma verificação falhar 2x, o Planejador ajusta o plano",
        icon: "🔄",
      },
      {
        id: "orch-exec",
        label: "Executor (Hydrogen) edita e roda testes",
        role: "Implementa os passos, executa build e verifica",
        icon: "⚡",
      },
    ],
    correctPipelineOrder: ["orch-plan", "orch-exec", "orch-handoff", "orch-review"],
    pipelineSuccessFeedback:
      "Orchestrator dominado! Você combinou planejamento de fronteira (Neon/Carbon/Opus) com execução ultrarrápida (Hydrogen/Sonnet) sem trocar de modelo manualmente.",
    takeaway:
      "No Antigravity, o Orchestrator entrega qualidade de modelo topo de linha com velocidade e economia de executor rápido.",
  },
  {
    id: "m4-l3",
    worldId: "world-4",
    order: 16,
    title: "Boss Final: Time Multi-Modelo Plan & Execute",
    subtitle: "Orquestrando Planejador, Executor e Verificador",
    type: "pipeline-builder",
    xpReward: 260,
    relatedConcepts: ["ai-agents", "rag", "gen-ai-llms"],
    relatedModels: ["claude-opus", "gemini-pro", "gemini-flash", "claude-sonnet"],
    briefing: {
      pillTitle: "O Padrão Ouro da Engenharia com IA",
      explanation:
        "Nos melhores agentes modernos (como sistemas Plan & Execute), um modelo de raciocínio máximo cria o plano arquitetural, modelos ágeis executam os passos e ferramentas reais validam o resultado.",
      keyTip: "Planejador (Pro/Opus) -> Executor Ágil (Flash/Sonnet) -> Validação Real (Testes/Build).",
    },
    scenario: {
      contextTitle: "Orquestrador de Engenharia Autônomo",
      contextDescription:
        "Finalize sua jornada ordenando os 4 estágios da arquitetura definitiva que combina o melhor do Claude e do Gemini!",
      constraints: [
        { label: "Etapas", value: "4 blocos em ordem" },
        { label: "Padrão", value: "Plan & Execute" },
        { label: "Status", value: "Staff AI Engineer" },
      ],
    },
    pipelineBlocks: [
      {
        id: "verify-build",
        label: "Rodar testes & build para validar",
        role: "Verifica na prática se nada quebrou antes da entrega",
        icon: "✅",
      },
      {
        id: "plan-flagship",
        label: "Gemini Pro / Claude Opus cria o Plano",
        role: "Define arquitetura, arquivos afetados e critérios de aceite",
        icon: "🧠",
      },
      {
        id: "rag-context",
        label: "Recuperar contexto real do repositório",
        role: "Busca arquivos e regras relevantes sem alucinar",
        icon: "📚",
      },
      {
        id: "execute-agile",
        label: "Claude Sonnet / Gemini Flash implementa",
        role: "Executa edições rápidas e limpas seguindo o plano",
        icon: "⚡",
      },
    ],
    correctPipelineOrder: ["rag-context", "plan-flagship", "execute-agile", "verify-build"],
    pipelineSuccessFeedback:
      "MISSÃO FINAL CONCLUÍDA! Você orquestrou contexto real, planejamento profundo, execução ágil e verificação determinística. Bem-vindo ao nível Staff AI Engineer!",
    takeaway:
      "Não existe 'um único modelo melhor para tudo'. Engenheiros excelentes combinam conceitos (ML, PLN, RAG, Agentes) e escolhem o tier certo de Claude ou Gemini para cada etapa.",
  },
];
