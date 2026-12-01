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

export interface ModelMetricProfile {
  velocidade: number; // 1 a 5
  raciocinio: number; // 1 a 5
  economiaCusto: number; // 1 a 5 (5 = mais econômico)
  multimodalidade: number; // 1 a 5
  janelaContexto: number; // 1 a 5
}

export type ThinkingLevel = "Low" | "Medium" | "High" | "Extra";

export type ThinkingMetricOverrides = Pick<
  ModelMetricProfile,
  "velocidade" | "raciocinio" | "economiaCusto"
>;

export interface AIModelSpec {
  id: ModelId;
  name: string;
  shortName: string;
  family: ModelFamily;
  environment: ModelEnvironment;
  thinkingLevels?: string;
  supportedThinkingLevels?: ThinkingLevel[];
  thinkingProfiles?: Partial<Record<ThinkingLevel, ThinkingMetricOverrides>>;
  tierLabel: string;
  tagline: string;
  superpower: string;
  useTags: string[];
  avoidTags: string[];
  contextWindowLabel: string;
  costLabel: string;
  speedLabel: string;
  summary: string;
  melhorPara: string[];
  evitarQuando: string[];
  exemploRealDev: string;
  metrics: ModelMetricProfile;
}

export interface ConceptMetricProfile {
  velocidade: number; // 1 a 5
  economia: number; // 1 a 5
  criacao: number; // 1 a 5
  dadosPrivados: number; // 1 a 5
  autonomia: number; // 1 a 5
}

export interface ConceptSpec {
  id: ConceptId;
  name: string;
  shortName: string;
  shortTag: string;
  roleLabel: string;
  oneLiner: string;
  useTags: string[];
  avoidTags: string[];
  miniExample: string;
  metrics: ConceptMetricProfile;
}
