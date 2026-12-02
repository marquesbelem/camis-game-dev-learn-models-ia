import type { AIModelSpec, ModelId, ThinkingLevel } from "@/types/game";

export type ModelTranslation = Partial<
  Pick<
    AIModelSpec,
    | "name"
    | "shortName"
    | "thinkingLevels"
    | "tierLabel"
    | "tagline"
    | "superpower"
    | "useTags"
    | "avoidTags"
    | "contextWindowLabel"
    | "costLabel"
    | "speedLabel"
    | "summary"
    | "melhorPara"
    | "evitarQuando"
    | "exemploRealDev"
  >
>;

export const ANTIGRAVITY_EN: {
  thinkingLevelUsage: Record<ThinkingLevel, string>;
  nanoBananaDescription: string;
} = {
  thinkingLevelUsage: {
    Low: "Quick edits and the lowest quota usage.",
    Medium: "The balanced default for everyday dev work.",
    High: "Detailed planning and multi-file debugging.",
    Extra: "Maximum depth (Neon and Hydrogen).",
  },
  nanoBananaDescription:
    "Antigravity's built-in visual engine for creating UI mockups, images and diagrams.",
};

export const MODELS_EN: Record<ModelId, ModelTranslation> = {
  "antigravity-orchestrator": {
    name: "Orchestrator (Antigravity)",
    shortName: "Orchestrator",
    thinkingLevels: "Auto (Planner + Executor)",
    tierLabel: "Dual Mode • Recommended Default",
    tagline:
      "A frontier Planner (Neon/Carbon/Opus) plus a fast Executor (Hydrogen/Sonnet) on the same task.",
    superpower: "Plans like a Senior, executes at high speed",
    useTags: ["Full features", "Multi-file debugging", "Save quota"],
    avoidTags: ["One-line edit", "Trivial script"],
    contextWindowLabel: "Multi-Model",
    costLabel: "$$ Optimized",
    speedLabel: "Agile + Accurate",
    summary:
      "Explores in read-only mode with a top-tier planner, hands edits and tests to a fast executor, and re-plans when something unexpected comes up.",
    melhorPara: [
      "Day-to-day development of full features and refactors",
      "Debugging where the plan may need adjusting after tests",
      "Saving Pro quota while keeping senior-level planning quality",
    ],
    evitarQuando: [
      "Trivial one-line edits that Hydrogen alone already handles",
      "Tasks where every micro-step demands maximum, unique reasoning",
    ],
    exemploRealDev:
      "Carbon/Neon plans the architecture while Hydrogen edits files and runs `npm run build`.",
  },
  "gemini-4-neon": {
    name: "Gemini 4 Neon",
    shortName: "4 Neon",
    thinkingLevels: "Low • Medium • High • Extra",
    tierLabel: "Antigravity Frontier • Pro/Ultra",
    tagline:
      "The default at the top of Antigravity's selector, combining interactive agility with deep reasoning.",
    superpower: "Antigravity's sweet spot, with an Extra level",
    useTags: ["General full-stack", "Hard bugs (Extra)", "Default Planner"],
    avoidTags: ["Free/Plus plan", "Trivial tasks"],
    contextWindowLabel: "512K tokens",
    costLabel: "$$$ Pro/Ultra",
    speedLabel: "Agile",
    summary:
      "The balance point of the Gemini 4 generation in Antigravity. Supports 4 effort levels (including Extra/xhigh) and acts as the default Planner.",
    melhorPara: [
      "New Antigravity conversations for general software engineering",
      "Moving from quick edits (Low/Medium) to complex bugs (Extra)",
      "Serving as the Orchestrator's default Planner on Pro/Ultra plans",
    ],
    evitarQuando: [
      "Free/Plus accounts (use Gemini 4 Hydrogen)",
      "Trivial scripts that don't need Pro quota",
    ],
    exemploRealDev:
      "Build a full-stack flow on Medium, then step up to Extra when chasing a tough bug.",
  },
  "gemini-4-carbon": {
    name: "Gemini 4 Carbon",
    shortName: "4 Carbon",
    thinkingLevels: "Low • Medium • High",
    tierLabel: "Antigravity Long-Horizon Architecture",
    tagline:
      "A specialist in long-horizon architectural planning and massive refactors.",
    superpower: "Long-horizon architect for big migrations",
    useTags: ["Architecture", "Large refactor", "Enterprise Planner"],
    avoidTags: ["Package updates", "Simple CSS tweak"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro/Ent",
    speedLabel: "Deliberate",
    summary:
      "Built for long-horizon structural decisions and large migrations. It is also the official Orchestrator Planner in Gemini Enterprise.",
    melhorPara: [
      "Long-horizon architecture and distributed systems",
      "Large refactors that span multiple modules",
      "Official Orchestrator Planner in Gemini Enterprise",
    ],
    evitarQuando: [
      "Simple package updates or formatting",
      "Quick UI tweaks where Hydrogen answers sooner",
    ],
    exemploRealDev:
      "Plan a critical production database migration and hand the execution to Hydrogen.",
  },
  "gemini-4-argon": {
    name: "Gemini 4 Argon",
    shortName: "4 Argon",
    thinkingLevels: "Low • Medium • High",
    tierLabel: "Antigravity Heavy Engineering",
    tagline:
      "Focused on heavy engineering, dense enterprise workflows and cybersecurity.",
    superpower: "Security hardening and critical concurrency",
    useTags: ["Cybersecurity", "Race conditions", "Critical systems"],
    avoidTags: ["Quick prototype", "Tight quota"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Pro/Ultra",
    speedLabel: "Deliberate",
    summary:
      "Built for frontier scenarios that demand maximum technical robustness, security auditing and critical concurrency work in Antigravity.",
    melhorPara: [
      "Cybersecurity and vulnerability analysis",
      "Hunting race conditions and concurrency failures",
      "Mission-critical enterprise workflows",
    ],
    evitarQuando: [
      "Rapid UI prototyping",
      "Tight quota budgets for simple tasks",
    ],
    exemploRealDev:
      "Audit OAuth authentication, multi-tenancy and asynchronous payment queues.",
  },
  "gemini-4-hydrogen": {
    name: "Gemini 4 Hydrogen",
    shortName: "4 Hydrogen",
    thinkingLevels: "Low • Medium • High • Extra",
    tierLabel: "Antigravity Fast • All Plans",
    tagline:
      "The fast engine on every Antigravity plan (Free included) and the default Executor.",
    superpower: "Top everyday speed + Free plan",
    useTags: ["Unit tests", "Maintenance/Docs", "Fast Executor"],
    avoidTags: ["Architecture from scratch", "Ambiguous systemic bug"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ All Plans",
    speedLabel: "Ultra-fast",
    summary:
      "Optimized for speed and everyday maintenance with no separate planning phase. The default Executor in Orchestrator mode.",
    melhorPara: [
      "Daily maintenance: packages, boilerplate and docs",
      "Writing unit tests for well-defined functions",
      "Executing plans created in Orchestrator mode",
    ],
    evitarQuando: [
      "Designing brand-new distributed architectures from scratch",
      "Debugging highly ambiguous systemic bugs on its own",
    ],
    exemploRealDev:
      "Generate 5 unit tests, update the README and run the build in seconds.",
  },
  "gemini-flash": {
    name: "Gemini Flash (3.8 / 3.7)",
    shortName: "3.8 Flash",
    tierLabel: "Multimodal Agility & Agents",
    tagline:
      "Cutting-edge speed with native multimodality for the API and Antigravity (Series 3).",
    superpower: "Reads video/screenshots + code with lightning-fast replies",
    useTags: ["Video/Screenshot + Code", "Fast agents", "Real-time API"],
    avoidTags: ["Extreme algorithms", "Simple mechanical batch"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Affordable",
    speedLabel: "Very Fast",
    summary:
      "An agile engine that combines high speed, great code and native multimodality (video, audio, image, PDF).",
    melhorPara: [
      "Visual debugging: a video or screenshot of a broken UI + code",
      "Fast IDE assistants and execution agents",
      "Real-time features at a low cost",
    ],
    evitarQuando: [
      "Very rare algorithmic bugs that need maximum reasoning",
      "Mechanical batch tasks that Flash-Lite already handles",
    ],
    exemploRealDev:
      "Analyze an MP4 of a modal flickering on iOS + the TSX and fix it in seconds.",
  },
  "gemini-pro": {
    name: "Gemini Pro (3.1 Pro)",
    shortName: "3.1 Pro",
    tierLabel: "Reasoning & 1M+ Context",
    tagline:
      "The flagship for structural reasoning, whole repositories via API and Antigravity Enterprise.",
    superpower: "Swallows entire monorepos + diagrams in 1M+ tokens",
    useTags: ["Entire monorepo", "Dense algorithm", "Diagrams + Code", "1M+ reports"],
    avoidTags: ["Tag classification", "Simple autocomplete"],
    contextWindowLabel: "1M+ tokens",
    costLabel: "$$$ Flagship",
    speedLabel: "Moderate",
    summary:
      "Deep structural reasoning and simultaneous understanding of huge codebases and extensive documentation.",
    melhorPara: [
      "Ingesting whole repositories + specs in a single context",
      "Dense reports that cross dozens of PDFs, spreadsheets and charts",
      "Designing complex architectures and algorithms",
      "Deep multimodal analysis of diagrams",
    ],
    evitarQuando: [
      "Simple classification or one-line autocomplete",
      "High-volume simple work where Flash/Lite are enough",
    ],
    exemploRealDev:
      "Cross-check 80 backend files + SQL + an infra diagram to find flaws.",
  },
  "gemini-flash-lite": {
    name: "Gemini Flash-Lite",
    shortName: "Flash-Lite",
    tierLabel: "Maximum Throughput (API)",
    tagline: "Google's cost-efficiency champion via API for massive scale.",
    superpower: "Minimal cost for millions of logs and translations",
    useTags: ["200k+ logs/day", "Moderation", "Batch translation"],
    avoidTags: ["Architecture", "Complex debugging"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ Ultra-low",
    speedLabel: "Instant",
    summary:
      "The highest tokens-per-second rate and lowest cost per million tokens for high-volume APIs.",
    melhorPara: [
      "Bulk processing of logs and telemetry",
      "Fast batch translation of UI strings and metadata",
      "Initial intent routing",
    ],
    evitarQuando: [
      "Architecture decisions or complex debugging",
      "Critical business rules",
    ],
    exemploRealDev:
      "Classify 100,000 feedback items per hour in milliseconds for pennies.",
  },
  "claude-haiku": {
    name: "Claude Haiku",
    shortName: "Haiku",
    tierLabel: "Speed & High Volume (API)",
    tagline: "Anthropic's budget-friendly sprinter for well-scoped tasks.",
    superpower: "Instant triage and low-cost JSON extraction",
    useTags: ["Issue triage", "Extract JSON", "Lightweight subagents"],
    avoidTags: ["Microservices from scratch", "Coupled legacy code"],
    contextWindowLabel: "1M tokens",
    costLabel: "$ Very low",
    speedLabel: "Ultra-fast",
    summary:
      "Minimal latency and high volume in automated pipelines. An excellent classifier, extractor or lightweight subagent.",
    melhorPara: [
      "Automatic triage of CI/CD logs and issues",
      "Structured JSON extraction",
      "Simple scripts and fast subagents",
    ],
    evitarQuando: [
      "Designing a microservices architecture from scratch",
      "Refactoring multiple coupled files",
    ],
    exemploRealDev:
      "Label 10,000 GitHub issues a day as bug, question or feature.",
  },
  "claude-sonnet": {
    name: "Claude Sonnet 5.5",
    shortName: "Sonnet 5.5",
    thinkingLevels: "Built-in thinking",
    tierLabel: "Daily Balance (API & Antigravity)",
    tagline:
      "The everyday gold standard of the Claude family for clean code and debugging.",
    superpower: "Clean, surgical code throughout the sprint",
    useTags: ["Daily features", "Unit tests", "PR review", "Slides & Decks"],
    avoidTags: ["Millions of logs", "Extreme ambiguity"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$ Moderate",
    speedLabel: "Fast",
    summary:
      "Combines excellent code quality with speed. In Antigravity it runs as Claude Sonnet 5.5 (thinking) and as the Executor.",
    melhorPara: [
      "Day-to-day development of features and endpoints",
      "Presentations (HTML/Marp slides), storytelling and executive writing",
      "Debugging stack traces and unit tests",
      "An agile Executor in agentic workflows",
    ],
    evitarQuando: [
      "Micro-tasks at the scale of millions (Haiku is far cheaper)",
      "Extremely ambiguous architectural problems",
    ],
    exemploRealDev:
      "Implement an authenticated REST endpoint + integration tests + a React screen.",
  },
  "claude-opus": {
    name: "Claude Opus 5.5",
    shortName: "Opus 5.5",
    thinkingLevels: "Built-in thinking",
    tierLabel: "Deep Reasoning (API & Antigravity)",
    tagline:
      "Anthropic's senior architect for complex, long-running problems.",
    superpower: "Legacy code surgeon and complex agent builder",
    useTags: ["Refactor legacy", "Critical migration", "Senior Planner"],
    avoidTags: ["Simple CSS", "Cheap high volume"],
    contextWindowLabel: "1M tokens",
    costLabel: "$$$ Premium",
    speedLabel: "Deliberate",
    summary:
      "Deep reasoning and long-horizon agentic loops. In Antigravity it runs as Opus 5.5 (thinking) and as the Planner.",
    melhorPara: [
      "Distributed architecture and critical migrations",
      "Deep refactoring of tightly coupled legacy code",
      "Security and concurrency audits",
    ],
    evitarQuando: [
      "Simple autocomplete or formatting",
      "Very high-volume pipelines on a short budget",
    ],
    exemploRealDev:
      "Decouple a legacy payments monolith without breaking contracts.",
  },
};
