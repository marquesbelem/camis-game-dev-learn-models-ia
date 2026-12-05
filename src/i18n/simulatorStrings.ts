export interface SimOption {
  label: string;
  sub: string;
}

export interface SimulatorStrings {
  title: string;
  /** Use **text** for bold. */
  subtitle: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  complexity: { simple: SimOption; medium: SimOption; critical: SimOption };
  priority: { cost: SimOption; balanced: SimOption; quality: SimOption };
  context: { short: SimOption; medium: SimOption; huge: SimOption };
  media: { text: SimOption; image: SimOption; videoAudio: SimOption };
  optionAnthropic: string;
  optionGemini: string;
  optionAntigravity: string;
  architectureOpinion: string;
  // recommendation texts
  effortDefault: string;
  tipDefault: string;
  badgeDefault: string;
  effortQualityHuge: string;
  effortQualityNormal: string;
  badgeQualityGemini: string;
  badgeQualityElite: string;
  tipQuality: string;
  effortCost: string;
  badgeCost: string;
  tipCost: string;
  effortMultimodal: string;
  badgeMultimodal: string;
  tipMultimodal: string;
  visualNote: string;
  openModelSpecs: string;
  openArchModalBtn: string;
  closeModal: string;
  shortHint: string;
}

export const SIMULATOR_STRINGS: { pt: SimulatorStrings; en: SimulatorStrings } = {
  pt: {
    title: "Simulador: Qual Modelo Usar?",
    subtitle:
      "Ajuste os parâmetros do seu projeto e veja em tempo real qual modelo **Claude** e qual modelo **Gemini** se encaixam melhor.",
    q1: "1. Complexidade Lógica da Tarefa",
    q2: "2. Prioridade do Projeto",
    q3: "3. Tamanho do Contexto de Entrada",
    q4: "4. Formato dos Dados",
    complexity: {
      simple: { label: "Simples", sub: "Logs / Tags" },
      medium: { label: "Média", sub: "Features / Testes" },
      critical: { label: "Crítica", sub: "Arquitetura" },
    },
    priority: {
      cost: { label: "Economia", sub: "Alto volume" },
      balanced: { label: "Equilíbrio", sub: "Uso diário" },
      quality: { label: "Qualidade", sub: "Zero erro" },
    },
    context: {
      short: { label: "Curto", sub: "1 arquivo" },
      medium: { label: "Médio", sub: "Módulo / PR" },
      huge: { label: "Gigante", sub: "Monorepo / Docs" },
    },
    media: {
      text: { label: "Código/Texto", sub: "Padrão dev" },
      image: { label: "Print/UI", sub: "Screenshots" },
      videoAudio: { label: "Vídeo/Áudio", sub: "Multimodal" },
    },
    optionAnthropic: "Opção Anthropic (Claude)",
    optionGemini: "Opção Gemini (API / Série 3)",
    optionAntigravity: "🚀 No Google Antigravity",
    architectureOpinion: "Parecer de Arquitetura:",
    effortDefault: "Orchestrator (Neon + Hydrogen)",
    tipDefault:
      "Para uso diário em desenvolvimento de software, Claude Sonnet e Gemini Flash (API) ou o modo Orchestrator no Google Antigravity entregam o melhor equilíbrio entre velocidade, qualidade e custo.",
    badgeDefault: "Empate Estratégico (Escolha por Ecossistema)",
    effortQualityHuge: "Gemini 4 Carbon (High) ou Orchestrator (Carbon)",
    effortQualityNormal: "Gemini 4 Neon (Extra / xhigh) ou Argon (High)",
    badgeQualityGemini: "Vantagem Gemini Pro / Carbon (Contexto & Multimodal)",
    badgeQualityElite: "Empate Elite (Opus / Pro / Carbon & Neon Extra)",
    tipQuality:
      "Problemas arquiteturais críticos justificam Claude Opus ou Gemini Pro via API — e dentro do Antigravity, Gemini 4 Carbon (High), Argon (High) ou Neon com nível Extra (xhigh).",
    effortCost: "Gemini 4 Hydrogen (Low) ou Gemini 3.8 Flash",
    badgeCost: "Foco Máximo em Economia & Velocidade",
    tipCost:
      "Via API, Gemini Flash-Lite e Claude Haiku minimizam custos em alto volume. No Antigravity, Gemini 4 Hydrogen (Low) executa edições e scripts rápidos sem gastar cota pesada.",
    effortMultimodal: "Gemini 4 Neon (Medium/High) ou Orchestrator",
    badgeMultimodal: "Vantagem Gemini (Multimodal Nativo & Contexto)",
    tipMultimodal:
      "Quando o fluxo envolve vídeo, áudio ou centenas de milhares de tokens juntos, Gemini Flash/Pro e Gemini 4 Neon/Orchestrator no Antigravity levam vantagem nativa.",
    visualNote:
      " Dica Antigravity: para gerar mockups de UI ou diagramas, o agente aciona automaticamente o Nano Banana 2.",
    openModelSpecs: "📋 Ver ficha",
    openArchModalBtn: "⚡ Ver parecer de arquitetura",
    closeModal: "Fechar",
    shortHint:
      "Toque nos filtros para simular e clique nos vencedores para abrir a ficha.",
  },
  en: {
    title: "Simulator: Which Model Should You Use?",
    subtitle:
      "Adjust your project's parameters and see in real time which **Claude** model and which **Gemini** model fit best.",
    q1: "1. Task Logic Complexity",
    q2: "2. Project Priority",
    q3: "3. Input Context Size",
    q4: "4. Data Format",
    complexity: {
      simple: { label: "Simple", sub: "Logs / Tags" },
      medium: { label: "Medium", sub: "Features / Tests" },
      critical: { label: "Critical", sub: "Architecture" },
    },
    priority: {
      cost: { label: "Savings", sub: "High volume" },
      balanced: { label: "Balanced", sub: "Daily use" },
      quality: { label: "Quality", sub: "Zero errors" },
    },
    context: {
      short: { label: "Short", sub: "1 file" },
      medium: { label: "Medium", sub: "Module / PR" },
      huge: { label: "Huge", sub: "Monorepo / Docs" },
    },
    media: {
      text: { label: "Code/Text", sub: "Dev default" },
      image: { label: "Screenshot/UI", sub: "Screenshots" },
      videoAudio: { label: "Video/Audio", sub: "Multimodal" },
    },
    optionAnthropic: "Anthropic Option (Claude)",
    optionGemini: "Gemini Option (API / Series 3)",
    optionAntigravity: "🚀 In Google Antigravity",
    architectureOpinion: "Architecture Opinion:",
    effortDefault: "Orchestrator (Neon + Hydrogen)",
    tipDefault:
      "For everyday software development, Claude Sonnet and Gemini Flash (API) or Orchestrator mode in Google Antigravity deliver the best balance of speed, quality and cost.",
    badgeDefault: "Strategic Tie (Pick by Ecosystem)",
    effortQualityHuge: "Gemini 4 Carbon (High) or Orchestrator (Carbon)",
    effortQualityNormal: "Gemini 4 Neon (Extra / xhigh) or Argon (High)",
    badgeQualityGemini: "Gemini Pro / Carbon Advantage (Context & Multimodal)",
    badgeQualityElite: "Elite Tie (Opus / Pro / Carbon & Neon Extra)",
    tipQuality:
      "Critical architectural problems justify Claude Opus or Gemini Pro via API — and inside Antigravity, Gemini 4 Carbon (High), Argon (High) or Neon with the Extra level (xhigh).",
    effortCost: "Gemini 4 Hydrogen (Low) or Gemini 3.8 Flash",
    badgeCost: "Maximum Focus on Savings & Speed",
    tipCost:
      "Via API, Gemini Flash-Lite and Claude Haiku minimize costs at high volume. In Antigravity, Gemini 4 Hydrogen (Low) runs quick edits and scripts without burning heavy quota.",
    effortMultimodal: "Gemini 4 Neon (Medium/High) or Orchestrator",
    badgeMultimodal: "Gemini Advantage (Native Multimodal & Context)",
    tipMultimodal:
      "When the workflow involves video, audio or hundreds of thousands of tokens at once, Gemini Flash/Pro and Gemini 4 Neon/Orchestrator in Antigravity have a native advantage.",
    visualNote:
      " Antigravity tip: to generate UI mockups or diagrams, the agent automatically calls Nano Banana 2.",
    openModelSpecs: "📋 View specs",
    openArchModalBtn: "⚡ View architecture rationale",
    closeModal: "Close",
    shortHint:
      "Tap the filters to simulate and click any winner to open its spec card.",
  },
};
