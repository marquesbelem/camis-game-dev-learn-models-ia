function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://camis-game-dev-learn-models-ia.vercel.app");

  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  name: "Camis AI Arena VS",
  shortName: "AI Arena VS",
  url: resolveSiteUrl(),
  title:
    "Camis AI Arena VS — Claude vs. Gemini, Antigravity e Engenharia de IA",
  description:
    "Comparador interativo 1v1 e simulador gratuito para desenvolvedores escolherem entre Claude (Haiku, Sonnet 5.5, Opus 5.5), Gemini (3.8 Flash, 3.1 Pro, Flash-Lite), Google Antigravity Gemini 4 (Hydrogen, Neon, Carbon, Argon, Orchestrator), RAG, ML, PLN, LLMs e Agentes de IA.",
  locale: "pt_BR",
  keywords: [
    "Claude vs Gemini",
    "qual modelo de IA usar",
    "Claude Sonnet vs Gemini Flash",
    "Claude Opus vs Sonnet",
    "Google Antigravity",
    "Antigravity Thinking",
    "Gemini 4 Neon",
    "Gemini 4 Carbon",
    "Gemini 4 Hydrogen",
    "Gemini 4 Argon",
    "Claude Sonnet 5.5",
    "Claude Opus 5.5",
    "Claude Haiku",
    "LLMs vs RAG",
    "RAG vs Agentes de IA",
    "Machine Learning vs LLMs",
    "comparativo modelos de IA",
    "Engenharia de IA",
    "jogo educativo programação",
    "gamificação dev",
    "Camis GameDev",
  ],
  author: {
    name: "Camis GameDev",
    url: "http://cmbelem.vercel.app/",
  },
} as const;
