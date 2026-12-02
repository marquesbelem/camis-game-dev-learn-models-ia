import {
  CONCEPTS_PAGE_FAQ,
  CuratedDuel,
  DuelFaqItem,
  MODELS_PAGE_FAQ,
  SIMULATOR_PAGE_FAQ,
} from "@/data/seoData";

export type DuelTexts = Pick<
  CuratedDuel,
  | "h1"
  | "seoTitle"
  | "metaDescription"
  | "verdictSummary"
  | "whenChooseP1"
  | "whenChooseP2"
>;

/** English texts per duel slug. Missing slugs fall back to PT. */
export const CURATED_DUELS_EN: Record<string, DuelTexts> = {
  "claude-sonnet-vs-gemini-flash": {
    h1: "Claude Sonnet 5.5 vs Gemini 3.8 Flash: Which One for Everyday Work?",
    seoTitle: "Claude Sonnet 5.5 vs Gemini 3.8 Flash — 1v1 Comparison",
    metaDescription:
      "Compare Claude Sonnet 5.5 and Gemini 3.8 Flash on speed, reasoning, cost and multimodality. Find out which model to pick for daily coding, video and API work.",
    verdictSummary:
      "Use Claude Sonnet 5.5 for surgical code, PR reviews and stack trace debugging; pick Gemini 3.8 Flash when you need more speed, lower cost per token and native reading of video, audio or screenshots.",
    whenChooseP1:
      "Daily backend/frontend features, endpoints with integration tests and clean refactoring.",
    whenChooseP2:
      "Visual debugging with UI video/screenshots, fast real-time agents and lower API cost.",
  },
  "claude-sonnet-vs-gemini-pro-slides-relatorios": {
    h1: "Claude Sonnet 5.5 vs Gemini 3.1 Pro: Which Is Better for Slides and Reports?",
    seoTitle:
      "Claude Sonnet 5.5 vs Gemini 3.1 Pro (Slides and Reports) — 1v1 Comparison",
    metaDescription:
      "Find out which AI is best for generating slides and reports: compare Claude Sonnet 5.5 (storytelling, executive copy and visual decks) vs Gemini 3.1 Pro (synthesis of multiple PDFs, spreadsheets and charts in 1M+ tokens).",
    verdictSummary:
      "For slides, choose Claude Sonnet 5.5 for its executive storytelling, lean copy and quick visual decks. For dense reports, choose Gemini 3.1 Pro to cross dozens of PDFs, spreadsheets and charts in 1M+ tokens.",
    whenChooseP1:
      "Executive slides, visual decks (HTML/React/Marp/PPTX), clear storytelling and presentation-ready copy delivered fast and at a great cost.",
    whenChooseP2:
      "Consolidating long reports across multiple PDFs, large spreadsheets, charts/images in 1M+ tokens and Google Workspace workflows.",
  },
  "claude-sonnet-vs-gemini-4-neon": {
    h1: "Claude Sonnet 5.5 vs Gemini 4 Neon: Comparison in Antigravity",
    seoTitle: "Claude Sonnet 5.5 vs Gemini 4 Neon — Antigravity Arena",
    metaDescription:
      "See the practical differences between Claude Sonnet 5.5 and Gemini 4 Neon in Google Antigravity, including Extra level support and quota cost.",
    verdictSummary:
      "Gemini 4 Neon is Antigravity's default sweet spot, with 4 effort levels (Low to Extra) and top multimodality; Claude Sonnet 5.5 shines at fast clean-code execution and precision in APIs/tests.",
    whenChooseP1:
      "Straightforward clean-code implementation and plan execution with predictable behavior.",
    whenChooseP2:
      "Full-stack tasks that alternate between quick edits (Medium) and deep bugs (Extra).",
  },
  "gemini-4-hydrogen-vs-gemini-4-neon": {
    h1: "Gemini 4 Hydrogen vs Gemini 4 Neon: Speed vs Frontier",
    seoTitle: "Gemini 4 Hydrogen vs Gemini 4 Neon — Which One to Choose?",
    metaDescription:
      "Learn when to use Gemini 4 Hydrogen (even on the Free plan) or Gemini 4 Neon (Pro/Ultra) in Google Antigravity, comparing speed, quota and reasoning.",
    verdictSummary:
      "Gemini 4 Hydrogen delivers top speed, a 1M window and quota savings on every plan; Gemini 4 Neon takes the lead when the problem demands frontier reasoning and senior-level planning.",
    whenChooseP1:
      "Unit tests, everyday maintenance, documentation, Free plan usage and fast execution.",
    whenChooseP2:
      "Complex full-stack engineering, design decisions and hard bugs with the Extra level.",
  },
  "claude-opus-vs-gemini-4-carbon": {
    h1: "Claude Opus 5.5 vs Gemini 4 Carbon: Duel of the Architects",
    seoTitle: "Claude Opus 5.5 vs Gemini 4 Carbon — Architecture & Legacy",
    metaDescription:
      "Compare Claude Opus 5.5 and Gemini 4 Carbon for distributed architecture, massive refactors and critical production migrations.",
    verdictSummary:
      "Both reach maximum reasoning (5/5): Claude Opus 5.5 excels at surgery on tightly coupled legacy code, while Gemini 4 Carbon offers more speed, 5/5 multimodality and the Enterprise Planner role.",
    whenChooseP1:
      "Decoupling complex legacy monoliths without breaking business contracts.",
    whenChooseP2:
      "Long-horizon architectural planning, large migrations and 1M multimodal context.",
  },
  "antigravity-orchestrator-vs-claude-opus": {
    h1: "Orchestrator (Antigravity) vs Claude Opus 5.5: Duo vs Solo",
    seoTitle: "Antigravity Orchestrator vs Claude Opus 5.5 — Comparison",
    metaDescription:
      "Find out when the Orchestrator duo mode (Planner + Executor) beats running Claude Opus 5.5 solo in speed, quota cost and quality.",
    verdictSummary:
      "The Orchestrator combines frontier planning with fast execution, saving Pro quota and responding faster; Claude Opus 5.5 solo makes sense when every micro-step demands continuous maximum reasoning.",
    whenChooseP1:
      "Complete features, multi-file debugging with re-planning and Pro quota savings.",
    whenChooseP2:
      "Extremely critical code where every edited line demands maximum depth.",
  },
  "claude-haiku-vs-gemini-flash-lite": {
    h1: "Claude Haiku vs Gemini Flash-Lite: Scale and Minimum Cost",
    seoTitle: "Claude Haiku vs Gemini Flash-Lite — High Volume via API",
    metaDescription:
      "Comparison between Claude Haiku and Gemini Flash-Lite for log triage, JSON extraction, moderation and bulk translation with minimal latency.",
    verdictSummary:
      "The two cost-efficiency champions tie on speed (5/5) and savings (5/5): Gemini Flash-Lite has the edge in multimodality (4/5) and massive throughput, while Claude Haiku shines at JSON extraction and lightweight subagents.",
    whenChooseP1:
      "Issue classification, structured JSON extraction and triage subagents.",
    whenChooseP2:
      "Bulk processing of hundreds of thousands of logs, moderation and batch translation.",
  },
  "claude-sonnet-vs-claude-opus": {
    h1: "Claude Sonnet 5.5 vs Claude Opus 5.5: When to Pay for Opus?",
    seoTitle: "Claude Sonnet 5.5 vs Claude Opus 5.5 — Practical Differences",
    metaDescription:
      "Understand the difference between Claude Sonnet 5.5 and Claude Opus 5.5 in speed, cost and reasoning to decide which one to use in your sprint.",
    verdictSummary:
      "Claude Sonnet 5.5 handles 80% of daily tasks with twice the agility and moderate cost; reserve Claude Opus 5.5 for critical legacy refactors, audits and complex architecture.",
    whenChooseP1:
      "Endpoints, React components, unit tests and quick Pull Request reviews.",
    whenChooseP2:
      "Highly coupled legacy systems, race conditions and high-risk architectural decisions.",
  },
  "claude-haiku-vs-claude-sonnet": {
    h1: "Claude Haiku vs Claude Sonnet 5.5: Triage vs Engineering",
    seoTitle: "Claude Haiku vs Claude Sonnet 5.5 — Anthropic Comparison",
    metaDescription:
      "Compare Claude Haiku and Claude Sonnet 5.5 to know when to use Anthropic's budget sprinter or the gold standard for code.",
    verdictSummary:
      "Use Claude Haiku for classification, routing and cheap high-volume extraction; step up to Claude Sonnet 5.5 whenever you need to write, debug or review production code.",
    whenChooseP1:
      "Automated CI/CD pipelines, ticket labeling and simple extraction.",
    whenChooseP2:
      "Full feature development, stack trace debugging and tests.",
  },
  "gemini-flash-vs-gemini-pro": {
    h1: "Gemini 3.8 Flash vs Gemini 3.1 Pro: Speed vs Monorepo",
    seoTitle: "Gemini 3.8 Flash vs Gemini 3.1 Pro — Google Comparison",
    metaDescription:
      "See when Gemini 3.8 Flash is enough and when Gemini 3.1 Pro (1M+ tokens) is worth it for dense algorithms and entire repositories.",
    verdictSummary:
      "Gemini 3.8 Flash delivers lightning-fast answers with full multimodality at a fraction of the cost; Gemini 3.1 Pro takes over when you need to cross entire monorepos, diagrams and dense algorithms.",
    whenChooseP1:
      "Real-time interactive agents, reading UI videos/screenshots and budget-friendly APIs.",
    whenChooseP2:
      "Ingesting entire repositories + specs (1M+ tokens) and designing complex algorithms.",
  },
  "claude-opus-vs-gemini-pro": {
    h1: "Claude Opus 5.5 vs Gemini 3.1 Pro: Flagships Head to Head",
    seoTitle: "Claude Opus 5.5 vs Gemini 3.1 Pro — Flagship Comparison",
    metaDescription:
      "Duel between the flagships Claude Opus 5.5 and Gemini 3.1 Pro in deep reasoning, 1M+ context window, multimodality and refactoring.",
    verdictSummary:
      "Both have 5/5 reasoning: Gemini 3.1 Pro leads in context window (1M+ tokens), multimodality (5/5) and relative speed; Claude Opus 5.5 is unbeatable as a legacy code surgeon and for long-running agents.",
    whenChooseP1:
      "Deep legacy code refactoring and agentic loops with a surgical focus on code.",
    whenChooseP2:
      "Crossing dozens of files, SQL and infrastructure diagrams in a single giant context.",
  },
  "gemini-4-neon-vs-gemini-4-carbon": {
    h1: "Gemini 4 Neon vs Gemini 4 Carbon: When to Switch in Antigravity?",
    seoTitle: "Gemini 4 Neon vs Gemini 4 Carbon — Google Antigravity",
    metaDescription:
      "Understand the differences between Gemini 4 Neon (Extra level, 512K) and Gemini 4 Carbon (1M tokens, long-range architecture) in Antigravity.",
    verdictSummary:
      "Gemini 4 Neon is more agile for everyday full-stack work and has Extra mode for pinpoint bugs; Gemini 4 Carbon doubles the window to 1M tokens and focuses on long-horizon architectural planning.",
    whenChooseP1:
      "Interactive development in Antigravity with effort flexibility from Low to Extra.",
    whenChooseP2:
      "Large migrations across multiple modules and long-term structural decisions.",
  },
  "gemini-4-carbon-vs-gemini-4-argon": {
    h1: "Gemini 4 Carbon vs Gemini 4 Argon: Architecture vs Cybersecurity",
    seoTitle: "Gemini 4 Carbon vs Gemini 4 Argon — Heavy-Duty Antigravity",
    metaDescription:
      "Compare Gemini 4 Carbon and Gemini 4 Argon in Antigravity: find out which model to use for architecture migrations or security and concurrency audits.",
    verdictSummary:
      "With closely matched metrics, the choice comes down to specialty: Gemini 4 Carbon focuses on long-horizon architecture and large migrations; Gemini 4 Argon specializes in cybersecurity and race conditions.",
    whenChooseP1:
      "Distributed systems, multi-module refactors and Enterprise planning.",
    whenChooseP2:
      "OAuth/multi-tenant audits, vulnerabilities and critical concurrency failures.",
  },
  "antigravity-orchestrator-vs-gemini-4-neon": {
    h1: "Orchestrator vs Gemini 4 Neon: Duo Mode or Single Model?",
    seoTitle: "Orchestrator vs Gemini 4 Neon — How to Use in Antigravity",
    metaDescription:
      "Learn when to let the Orchestrator coordinate Planner + Executor automatically or pick Gemini 4 Neon directly in Antigravity.",
    verdictSummary:
      "The Orchestrator uses a senior planner and delegates edits to a fast executor, saving quota; Gemini 4 Neon directly gives you immediate manual control of the 4 effort levels (Low to Extra).",
    whenChooseP1:
      "End-to-end complete features and Pro quota savings with automatic re-planning.",
    whenChooseP2:
      "Fine control of the effort level (e.g. locking on Extra for a hard bug).",
  },
  "machine-learning-vs-llms": {
    h1: "Machine Learning vs LLMs (Generative AI): When to Use Each?",
    seoTitle: "Machine Learning vs LLMs — Differences in AI Engineering",
    metaDescription:
      "Understand in practice when to use classic Machine Learning (tabular data and cheap prediction) or LLMs (code generation, text and reasoning).",
    verdictSummary:
      "Classic Machine Learning wins on speed (5/5) and savings (5/5) for predicting numbers and fraud on tabular data; LLMs win on creation (5/5) of text, code and unstructured summaries.",
    whenChooseP1:
      "Churn prediction, transaction fraud detection, credit scoring and tabular data.",
    whenChooseP2:
      "Generating code, summarizing documents, translating and chatting in natural language.",
  },
  "llms-vs-rag": {
    h1: "Pure LLMs vs RAG (Retrieval-Augmented Generation): Which One to Choose?",
    seoTitle: "LLMs vs RAG — Answering with Private Data Without Hallucinating",
    metaDescription:
      "Compare using a pure LLM or implementing RAG with a vector database to answer questions about manuals, PDFs and up-to-date company data.",
    verdictSummary:
      "A pure LLM relies only on what it learned in training; RAG connects the LLM to a semantic search over your private, up-to-date documents, reducing hallucinations with real citations.",
    whenChooseP1:
      "General programming tasks, creative writing and stable public knowledge.",
    whenChooseP2:
      "Support on internal policies, knowledge bases, PDFs and data that changes constantly.",
  },
  "llms-vs-agentes-ia": {
    h1: "LLMs vs AI Agents: Single Answer vs Autonomy with Tools",
    seoTitle: "LLMs vs AI Agents — Understand the Difference in Practice",
    metaDescription:
      "See the difference between a traditional LLM (prompt -> answer) and AI Agents that plan, call tools, run tests and self-correct.",
    verdictSummary:
      "LLMs are faster and cheaper for 1-step answers; AI Agents have autonomy (5/5) to plan, call APIs/tools, run builds/tests and iterate until the goal is met.",
    whenChooseP1:
      "Direct questions, summaries, one-off code generation or quick classification.",
    whenChooseP2:
      "Multi-step flows in IDEs, automations with external APIs and iterative bug fixing.",
  },
  "pln-vs-rag": {
    h1: "NLP vs RAG: Understand How They Complement Each Other",
    seoTitle: "NLP vs RAG — Tokenization, Embeddings and Augmented Generation",
    metaDescription:
      "Discover the difference between Natural Language Processing (NLP) and RAG pipelines, and why embeddings are the bridge between the two.",
    verdictSummary:
      "NLP provides the foundation of tokenization, intent classification and embeddings with maximum speed and savings; RAG uses those embeddings in the retrieval step to feed a generator LLM.",
    whenChooseP1:
      "Sentiment analysis, entity extraction, ticket routing and pure semantic search.",
    whenChooseP2:
      "Generating complete, contextualized answers that cite passages from the knowledge base.",
  },
  "rag-vs-agentes-ia": {
    h1: "RAG vs AI Agents: Data Retrieval vs Autonomous Action",
    seoTitle: "RAG vs AI Agents — When to Use Each Architecture",
    metaDescription:
      "Compare RAG and AI Agents to decide between a query pipeline over private documents or an autonomous system that takes actions.",
    verdictSummary:
      "RAG focuses on querying private data (5/5) with lower cost and predictable latency; AI Agents add autonomy (5/5) to choose tools, write files, run commands and act on systems.",
    whenChooseP1:
      "Q&A assistants over documentation, enterprise search and manual-based support.",
    whenChooseP2:
      "Automations that investigate problems, query multiple sources and take real actions.",
  },
};

export const MODELS_PAGE_FAQ_EN: DuelFaqItem[] = [
  {
    question: "What is the practical difference between Claude and Gemini for programming?",
    answer:
      "Claude (Haiku, Sonnet 5.5, Opus 5.5) stands out in clean code, surgical refactoring and stack trace debugging. Gemini (3.8 Flash, 3.1 Pro, Flash-Lite and the Gemini 4 series in Antigravity) stands out in native multimodality (video, audio, screenshots + code), massive 1M+ token windows and cost-efficient throughput.",
  },
  {
    question: "How do the effort levels (Low, Medium, High, Extra) work in Antigravity?",
    answer:
      "In Google Antigravity, Gemini 4 models let you adjust reasoning depth: Low prioritizes speed and quota savings; Medium is the daily balance; High deepens multi-file debugging (the maximum for Carbon and Argon); Extra unlocks maximum depth exclusively for 4 Neon and 4 Hydrogen.",
  },
  {
    question: "What is Orchestrator mode in Antigravity?",
    answer:
      "The Orchestrator automatically combines a frontier Planner (such as Neon, Carbon or Opus) that explores and architects in read-only mode with a fast Executor (such as Hydrogen or Sonnet) that edits files and runs tests, saving Pro quota.",
  },
  {
    question: "Which model should I choose for high volume and lowest cost via API?",
    answer:
      "For hundreds of thousands of simple requests (logs, moderation, batch translation, JSON triage), choose Gemini Flash-Lite or Claude Haiku, both with 5/5 speed and savings.",
  },
  {
    question: "Which model is best for generating slides and executive reports?",
    answer:
      "For slides, Claude Sonnet 5.5 usually delivers better executive storytelling, lean copy and visual decks in HTML/Marp/PPTX at a great cost. For dense reports that cross dozens of PDFs, spreadsheets and charts, Gemini 3.1 Pro wins thanks to its 1M+ token window and native multimodality (and in Antigravity, Nano Banana 2 helps generate diagrams and visuals).",
  },
];

export const CONCEPTS_PAGE_FAQ_EN: DuelFaqItem[] = [
  {
    question: "When should I use classic Machine Learning instead of an LLM?",
    answer:
      "Use classic Machine Learning whenever the problem involves numeric prediction, classification or fraud detection on tabular/historical data. It costs a tiny fraction and responds in milliseconds.",
  },
  {
    question: "What is the difference between a pure LLM and RAG?",
    answer:
      "A pure LLM answers only with what it was trained on, and may hallucinate about recent or internal data. RAG (Retrieval-Augmented Generation) fetches real passages from a vector database with your private documents before generating the answer.",
  },
  {
    question: "What turns an LLM into an AI Agent?",
    answer:
      "An AI Agent runs in an autonomous loop: it plans steps, calls external tools (APIs, terminal, database, file reading), observes the result and self-corrects until the goal is met.",
  },
  {
    question: "What is the role of NLP in modern AI Engineering?",
    answer:
      "NLP remains essential at the base of modern systems: tokenization, entity extraction, sentiment analysis and embedding generation that power semantic search and RAG pipelines.",
  },
];

export const SIMULATOR_PAGE_FAQ_EN: DuelFaqItem[] = [
  {
    question: "How do I choose the ideal model for my production project?",
    answer:
      "Evaluate four axes: reasoning complexity (simple, daily or architecture/legacy), required context size (up to 1M+ tokens), multimodal input (video/audio/screenshots) and priority (speed/cost vs. depth).",
  },
  {
    question: "When does a 1M+ token context window really make a difference?",
    answer:
      "It is decisive when you need to cross dozens of monorepo files, SQL schemas, long logs and infrastructure diagrams in a single call, a scenario where Gemini 3.1 Pro, Carbon and Hydrogen shine.",
  },
  {
    question: "Can I combine more than one model in the same application?",
    answer:
      "Yes! In production it is common to use a budget model (Flash-Lite or Haiku) for triage and routing, and call Sonnet 5.5, 4 Neon, 3.1 Pro or Opus 5.5 only for the steps that require complex reasoning.",
  },
];

/** Returns the duel with EN texts applied when locale is "en" (PT fallback). */
export function localizeDuel(
  duel: CuratedDuel,
  locale: "pt" | "en"
): CuratedDuel {
  if (locale !== "en") return duel;
  const en = CURATED_DUELS_EN[duel.slug];
  return en ? { ...duel, ...en } : duel;
}

export function getModelsFaq(locale: "pt" | "en"): DuelFaqItem[] {
  return locale === "en" ? MODELS_PAGE_FAQ_EN : MODELS_PAGE_FAQ;
}
export function getConceptsFaq(locale: "pt" | "en"): DuelFaqItem[] {
  return locale === "en" ? CONCEPTS_PAGE_FAQ_EN : CONCEPTS_PAGE_FAQ;
}
export function getSimulatorFaq(locale: "pt" | "en"): DuelFaqItem[] {
  return locale === "en" ? SIMULATOR_PAGE_FAQ_EN : SIMULATOR_PAGE_FAQ;
}
