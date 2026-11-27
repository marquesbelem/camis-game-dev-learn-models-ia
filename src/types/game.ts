export type ModelFamily = "claude" | "gemini";

export type ModelEnvironment = "api" | "antigravity" | "both";

export type ModelId =
  | "claude-haiku"
  | "claude-sonnet"
  | "claude-opus"
  | "gemini-flash-lite"
  | "gemini-flash"
  | "gemini-pro"
  | "gemini-4-hydrogen"
  | "gemini-4-neon"
  | "gemini-4-carbon"
  | "gemini-4-argon"
  | "antigravity-orchestrator";

export type ConceptId =
  | "machine-learning"
  | "pln"
  | "gen-ai-llms"
  | "rag"
  | "ai-agents";

export type ChallengeType = "model-router" | "pipeline-builder" | "duel-choice";

export interface ModelMetricProfile {
  velocidade: number; // 1 a 5
  raciocinio: number; // 1 a 5
  economiaCusto: number; // 1 a 5 (5 = mais econômico)
  multimodalidade: number; // 1 a 5
  janelaContexto: number; // 1 a 5
}

export interface AIModelSpec {
  id: ModelId;
  name: string;
  family: ModelFamily;
  environment: ModelEnvironment;
  thinkingLevels?: string;
  tierLabel: string;
  tagline: string;
  contextWindowLabel: string;
  costLabel: string;
  speedLabel: string;
  summary: string;
  melhorPara: string[];
  evitarQuando: string[];
  exemploRealDev: string;
  metrics: ModelMetricProfile;
}

export interface ConceptStep {
  title: string;
  detail: string;
  icon: string;
}

export interface ConceptSpec {
  id: ConceptId;
  title: string;
  shortTag: string;
  analogiaDev: string;
  resumoSimples: string;
  fluxoVisual: ConceptStep[];
  exemploNoDesenvolvimento: string;
  erroComumDeIniciante: string;
  quandoUsar: string;
}

export interface TelemetryPreview {
  velocidade: string;
  custo: string;
  qualidadeTecnica: string;
  contexto: string;
}

export interface ModelRouterOption {
  id: string;
  modelId?: ModelId;
  label: string;
  sublabel: string;
  familyTag?: "claude" | "gemini" | "hybrid" | "concept";
  isOptimal: boolean;
  isAcceptable?: boolean;
  feedback: string;
  telemetry: TelemetryPreview;
}

export interface PipelineBlock {
  id: string;
  label: string;
  role: string;
  icon: string;
}

export interface LevelSpec {
  id: string;
  worldId: string;
  order: number;
  title: string;
  subtitle: string;
  type: ChallengeType;
  xpReward: number;
  relatedConcepts: ConceptId[];
  relatedModels?: ModelId[];
  briefing: {
    pillTitle: string;
    explanation: string;
    keyTip: string;
  };
  scenario: {
    contextTitle: string;
    contextDescription: string;
    constraints: Array<{ label: string; value: string }>;
  };
  // Para model-router e duel-choice
  options?: ModelRouterOption[];
  // Para pipeline-builder (estilo Lightbot)
  pipelineBlocks?: PipelineBlock[];
  correctPipelineOrder?: string[];
  pipelineSuccessFeedback?: string;
  takeaway: string;
}

export interface WorldSpec {
  id: string;
  order: number;
  title: string;
  description: string;
  accentLabel: string;
}

export interface BadgeSpec {
  id: string;
  title: string;
  description: string;
  archetype: "Conquistador" | "Explorador";
  symbolPath: string;
}

export interface PlayerProgress {
  completedLevels: Record<string, { stars: 1 | 2 | 3; completedAt: string }>;
  xp: number;
  unlockedBadges: string[];
  visitedConcepts: ConceptId[];
  simulatorRuns: number;
  easterEggFound: boolean;
}
