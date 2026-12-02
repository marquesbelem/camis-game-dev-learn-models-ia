import type { ConceptId, ConceptSpec } from "@/types/game";

export type ConceptTranslation = Partial<
  Pick<
    ConceptSpec,
    | "name"
    | "shortName"
    | "shortTag"
    | "roleLabel"
    | "oneLiner"
    | "useTags"
    | "avoidTags"
    | "miniExample"
  >
>;

export const CONCEPTS_EN: Record<ConceptId, ConceptTranslation> = {
  "machine-learning": {
    name: "Machine Learning (ML)",
    shortName: "Machine Learning",
    shortTag: "Tabular Prediction",
    roleLabel: "HISTORICAL DATA • MS",
    oneLiner:
      "Learns mathematical rules from historical data to predict numbers in milliseconds.",
    useTags: ["Detect fraud", "Predict churn", "Recommendation"],
    avoidTags: ["Generate code", "Chat in text"],
    miniExample: "Fraud score at checkout in 2ms at almost zero cost.",
  },
  pln: {
    name: "Natural Language Processing (NLP)",
    shortName: "NLP",
    shortTag: "Text ↔ Vectors",
    roleLabel: "EMBEDDINGS • SEMANTICS",
    oneLiner:
      "Turns human language into tokens and numeric vectors so you can search by meaning.",
    useTags: ["Semantic search", "Sentiment", "Extract entities"],
    avoidTags: ["Build a system from scratch", "Act in the terminal"],
    miniExample: "'Sign in to account' finds 'Reset login' through vectors.",
  },
  "gen-ai-llms": {
    name: "Generative AI & LLMs",
    shortName: "LLMs / GenAI",
    shortTag: "Generation & Code",
    roleLabel: "TOKENS • CONTEXT",
    oneLiner:
      "Predicts the next token to generate code, text and plans within the Context Window.",
    useTags: ["Generate code", "Refactor", "Explain errors"],
    avoidTags: ["Private data without context", "Simple tabular score"],
    miniExample: "Generate a React component + tests from a clear prompt.",
  },
  rag: {
    name: "RAG (Retrieval-Augmented Generation)",
    shortName: "RAG",
    shortTag: "Vector Lookup",
    roleLabel: "PRIVATE DATA • SOURCES",
    oneLiner:
      "Retrieves only the relevant passages from your private knowledge base before the LLM answers.",
    useTags: ["Internal docs", "Living knowledge base", "High traffic"],
    avoidTags: ["Single small file", "Numeric prediction"],
    miniExample: "Support pulls 3KB from the Wiki instead of pasting 600 pages.",
  },
  "ai-agents": {
    name: "AI Agents",
    shortName: "AI Agents",
    shortTag: "Loop & Tools",
    roleLabel: "AUTONOMY • TERMINAL/APIS",
    oneLiner:
      "An LLM in a loop that plans, uses tools (terminal/APIs), reads errors and corrects itself.",
    useTags: ["Fix tests", "Multi-file", "IDE automation"],
    avoidTags: ["Simple one-step question", "Cheap batch triage"],
    miniExample: "Edits code, runs `npm test`, sees the error and fixes it on its own.",
  },
};
