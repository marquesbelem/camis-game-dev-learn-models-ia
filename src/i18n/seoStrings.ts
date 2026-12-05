export type Locale = "pt" | "en";

export interface SeoStrings {
  modelsDuelsTitle: string;
  modelsDuelsDesc: string;
  catalogTitle: string;
  catalogHint: string;
  catalogCta: string;
  thinking: string;
  devExample: string;
  conceptsDuelsTitle: string;
  conceptsGuideTitle: string;
  conceptsGuideHint: string;
  conceptsGuideCta: string;
  conceptExample: string;
  criteriaTitle: string;
  criteriaHint: string;
  criteriaCta: string;
  /** Use **text** for bold. */
  criteriaRules: string[];
  tapCardHint: string;
  openCardCta: string;
  criteriaCardTitles: [string, string, string];
  closeModal: string;
}

export const SEO_STRINGS: { pt: SeoStrings; en: SeoStrings } = {
  pt: {
    modelsDuelsTitle: "⚔️ Comparativos Diretos Populares (Modelos)",
    modelsDuelsDesc:
      "Acesse análises detalhadas e vereditos práticos para os duelos mais buscados entre Claude, Gemini API e Google Antigravity Gemini 4.",
    catalogTitle:
      "📚 Catálogo Completo dos 11 Modelos de IA (Claude, Gemini & Antigravity)",
    catalogHint:
      "Toque para expandir as fichas técnicas completas, casos de uso e exemplos reais de desenvolvimento.",
    catalogCta: "Ver fichas",
    thinking: "Thinking",
    devExample: "Exemplo dev",
    conceptsDuelsTitle: "🧠 Duelos Populares entre Conceitos de Engenharia de IA",
    conceptsGuideTitle: "📖 Guia Completo: ML, PLN, LLMs, RAG e Agentes de IA",
    conceptsGuideHint:
      "Toque para ver o resumo prático, casos ideais e exemplos reais de cada arquitetura.",
    conceptsGuideCta: "Ver guia",
    conceptExample: "Ex.",
    criteriaTitle: "🧭 Critérios de Arquitetura: Como Escolher o Modelo Certo",
    criteriaHint:
      "Toque para ver as regras práticas de decisão entre Claude, Gemini API e Antigravity Gemini 4.",
    criteriaCta: "Ver regras",
    criteriaRules: [
      "**1. Alto volume e custo mínimo:** use **Gemini Flash-Lite** ou **Claude Haiku** para logs, moderação, extração JSON e triagem.",
      "**2. Sprint diária e multimodalidade:** **Claude Sonnet 5.5** e **Gemini 3.8 Flash** (ou **4 Hydrogen** e **4 Neon** no Antigravity) entregam o melhor equilíbrio.",
      "**3. Arquitetura, legado e segurança:** **Claude Opus 5.5**, **Gemini 3.1 Pro**, **4 Carbon** e **4 Argon** oferecem raciocínio profundo e contextos extensos.",
    ],
    tapCardHint: "Toque em qualquer card para abrir o popup com detalhes",
    openCardCta: "Abrir card",
    criteriaCardTitles: [
      "⚡ Alto Volume & Economia",
      "🎯 Sprint Diária & Multimodal",
      "🏛️ Arquitetura & Legado",
    ],
    closeModal: "Fechar",
  },
  en: {
    modelsDuelsTitle: "⚔️ Popular Head-to-Head Comparisons (Models)",
    modelsDuelsDesc:
      "Get detailed analyses and practical verdicts for the most searched duels between Claude, Gemini API and Google Antigravity Gemini 4.",
    catalogTitle:
      "📚 Complete Catalog of the 11 AI Models (Claude, Gemini & Antigravity)",
    catalogHint:
      "Tap to expand the full spec sheets, use cases and real development examples.",
    catalogCta: "View specs",
    thinking: "Thinking",
    devExample: "Dev example",
    conceptsDuelsTitle: "🧠 Popular Duels Between AI Engineering Concepts",
    conceptsGuideTitle: "📖 Complete Guide: ML, NLP, LLMs, RAG and AI Agents",
    conceptsGuideHint:
      "Tap to see the practical summary, ideal use cases and real examples of each architecture.",
    conceptsGuideCta: "View guide",
    conceptExample: "E.g.",
    criteriaTitle: "🧭 Architecture Criteria: How to Pick the Right Model",
    criteriaHint:
      "Tap to see the practical decision rules between Claude, Gemini API and Antigravity Gemini 4.",
    criteriaCta: "View rules",
    criteriaRules: [
      "**1. High volume and minimum cost:** use **Gemini Flash-Lite** or **Claude Haiku** for logs, moderation, JSON extraction and triage.",
      "**2. Daily sprint and multimodality:** **Claude Sonnet 5.5** and **Gemini 3.8 Flash** (or **4 Hydrogen** and **4 Neon** in Antigravity) deliver the best balance.",
      "**3. Architecture, legacy and security:** **Claude Opus 5.5**, **Gemini 3.1 Pro**, **4 Carbon** and **4 Argon** offer deep reasoning and large contexts.",
    ],
    tapCardHint: "Tap any card to open the details popup",
    openCardCta: "Open card",
    criteriaCardTitles: [
      "⚡ High Volume & Savings",
      "🎯 Daily Sprint & Multimodal",
      "🏛️ Architecture & Legacy",
    ],
    closeModal: "Close",
  },
};
