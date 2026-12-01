import { AI_CONCEPTS, getConceptById } from "@/data/conceptsData";
import { AI_MODELS, getModelById } from "@/data/modelsData";
import { ConceptId, ModelId } from "@/types/game";

export interface DuelFaqItem {
  question: string;
  answer: string;
}

export interface CuratedDuel {
  slug: string;
  kind: "models" | "concepts";
  p1: ModelId | ConceptId;
  p2: ModelId | ConceptId;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  verdictSummary: string;
  whenChooseP1: string;
  whenChooseP2: string;
}

export const CURATED_DUELS: CuratedDuel[] = [
  // =========================================================================
  // 14 DUELOS CURADOS DE MODELOS
  // =========================================================================
  {
    slug: "claude-sonnet-vs-gemini-flash",
    kind: "models",
    p1: "claude-sonnet",
    p2: "gemini-flash",
    h1: "Claude Sonnet 5.5 vs Gemini 3.8 Flash: Qual Usar no Dia a Dia?",
    seoTitle: "Claude Sonnet 5.5 vs Gemini 3.8 Flash — Comparativo 1v1",
    metaDescription:
      "Compare Claude Sonnet 5.5 e Gemini 3.8 Flash em velocidade, raciocínio, custo e multimodalidade. Descubra qual modelo escolher para código diário, vídeo e API.",
    verdictSummary:
      "Use Claude Sonnet 5.5 para código cirúrgico, review de PR e debugging de stack traces; escolha Gemini 3.8 Flash quando precisar de maior velocidade, menor custo por token e leitura nativa de vídeo, áudio ou prints.",
    whenChooseP1:
      "Features diárias de backend/frontend, endpoints com testes de integração e refatoração limpa.",
    whenChooseP2:
      "Debugging visual com vídeo/print da UI, agentes rápidos em tempo real e menor custo na API.",
  },
  {
    slug: "claude-sonnet-vs-gemini-pro-slides-relatorios",
    kind: "models",
    p1: "claude-sonnet",
    p2: "gemini-pro",
    h1: "Claude Sonnet 5.5 vs Gemini 3.1 Pro: Qual é Melhor para Gerar Slides e Relatórios?",
    seoTitle: "Claude Sonnet 5.5 vs Gemini 3.1 Pro (Slides e Relatórios) — Comparativo 1v1",
    metaDescription:
      "Descubra qual IA é melhor para gerar slides e relatórios: compare Claude Sonnet 5.5 (storytelling, copy executivo e decks visuais) vs Gemini 3.1 Pro (síntese de múltiplos PDFs, planilhas e gráficos em 1M+ tokens).",
    verdictSummary:
      "Para gerar slides, escolha Claude Sonnet 5.5 pelo storytelling executivo, copy enxuto e decks visuais ágeis. Para relatórios densos, escolha Gemini 3.1 Pro para cruzar dezenas de PDFs, planilhas e gráficos em 1M+ tokens.",
    whenChooseP1:
      "Gerar slides executivos, decks visuais (HTML/React/Marp/PPTX), storytelling claro e textos prontos para apresentar com rapidez e ótimo custo.",
    whenChooseP2:
      "Consolidar relatórios extensos cruzando múltiplos PDFs, planilhas grandes, gráficos/imagens em 1M+ tokens e fluxos no Google Workspace.",
  },
  {
    slug: "claude-sonnet-vs-gemini-4-neon",
    kind: "models",
    p1: "claude-sonnet",
    p2: "gemini-4-neon",
    h1: "Claude Sonnet 5.5 vs Gemini 4 Neon: Comparativo no Antigravity",
    seoTitle: "Claude Sonnet 5.5 vs Gemini 4 Neon — Antigravity Arena",
    metaDescription:
      "Veja as diferenças práticas entre Claude Sonnet 5.5 e Gemini 4 Neon no Google Antigravity, incluindo suporte ao nível Extra e custo de cota.",
    verdictSummary:
      "Gemini 4 Neon é o ponto de equilíbrio padrão do Antigravity com 4 níveis de esforço (Low a Extra) e multimodalidade máxima; Claude Sonnet 5.5 brilha em execução rápida de código limpo e precisão em APIs/testes.",
    whenChooseP1:
      "Implementação direta de código limpo e execução de planos com comportamento previsível.",
    whenChooseP2:
      "Tarefas full-stack que alternam entre edições ágeis (Medium) e bugs profundos (Extra).",
  },
  {
    slug: "gemini-4-hydrogen-vs-gemini-4-neon",
    kind: "models",
    p1: "gemini-4-hydrogen",
    p2: "gemini-4-neon",
    h1: "Gemini 4 Hydrogen vs Gemini 4 Neon: Velocidade vs Fronteira",
    seoTitle: "Gemini 4 Hydrogen vs Gemini 4 Neon — Qual Escolher?",
    metaDescription:
      "Entenda quando usar Gemini 4 Hydrogen (inclusive no plano Free) ou Gemini 4 Neon (Pro/Ultra) no Google Antigravity, comparando velocidade, cota e raciocínio.",
    verdictSummary:
      "Gemini 4 Hydrogen entrega velocidade máxima, janela de 1M e economia de cota em todos os planos; Gemini 4 Neon assume a liderança quando o problema exige raciocínio de fronteira e planejamento sênior.",
    whenChooseP1:
      "Testes unitários, manutenção cotidiana, documentação, uso no plano Free e execução rápida.",
    whenChooseP2:
      "Engenharia full-stack complexa, decisões de design e bugs difíceis com nível Extra.",
  },
  {
    slug: "claude-opus-vs-gemini-4-carbon",
    kind: "models",
    p1: "claude-opus",
    p2: "gemini-4-carbon",
    h1: "Claude Opus 5.5 vs Gemini 4 Carbon: Duelo de Arquitetos",
    seoTitle: "Claude Opus 5.5 vs Gemini 4 Carbon — Arquitetura & Legado",
    metaDescription:
      "Compare Claude Opus 5.5 e Gemini 4 Carbon para arquitetura distribuída, refatorações massivas e migrações críticas em produção.",
    verdictSummary:
      "Ambos atingem raciocínio máximo (5/5): Claude Opus 5.5 se destaca em cirurgias de código legado acoplado, enquanto Gemini 4 Carbon oferece maior velocidade, multimodalidade 5/5 e papel de Planejador Enterprise.",
    whenChooseP1:
      "Desacoplar monolitos legados complexos sem quebrar contratos de negócio.",
    whenChooseP2:
      "Planejamento arquitetural de longo horizonte, grandes migrações e contexto multimodal 1M.",
  },
  {
    slug: "antigravity-orchestrator-vs-claude-opus",
    kind: "models",
    p1: "antigravity-orchestrator",
    p2: "claude-opus",
    h1: "Orchestrator (Antigravity) vs Claude Opus 5.5: Dupla vs Solo",
    seoTitle: "Antigravity Orchestrator vs Claude Opus 5.5 — Comparativo",
    metaDescription:
      "Descubra quando o modo dupla Orchestrator (Planejador + Executor) supera rodar Claude Opus 5.5 solo em velocidade, custo de cota e qualidade.",
    verdictSummary:
      "O Orchestrator combina planejamento de fronteira com execução veloz, economizando cota Pro e respondendo mais rápido; Claude Opus 5.5 solo faz sentido quando cada micro-passo exige raciocínio máximo contínuo.",
    whenChooseP1:
      "Features completas, debug multi-arquivo com replanejamento e economia de cota Pro.",
    whenChooseP2:
      "Trechos extremamente críticos em que cada linha editada demanda profundidade máxima.",
  },
  {
    slug: "claude-haiku-vs-gemini-flash-lite",
    kind: "models",
    p1: "claude-haiku",
    p2: "gemini-flash-lite",
    h1: "Claude Haiku vs Gemini Flash-Lite: Escala e Custo Mínimo",
    seoTitle: "Claude Haiku vs Gemini Flash-Lite — Alto Volume via API",
    metaDescription:
      "Comparativo entre Claude Haiku e Gemini Flash-Lite para triagem de logs, extração de JSON, moderação e tradução em massa com latência mínima.",
    verdictSummary:
      "Os dois campeões de custo-eficiência empatam em velocidade (5/5) e economia (5/5): Gemini Flash-Lite leva vantagem em multimodalidade (4/5) e throughput massivo, enquanto Claude Haiku brilha em extração JSON e subagentes leves.",
    whenChooseP1:
      "Classificação de issues, extração estruturada de JSON e subagentes de triagem.",
    whenChooseP2:
      "Processamento em massa de centenas de milhares de logs, moderação e tradução em lote.",
  },
  {
    slug: "claude-sonnet-vs-claude-opus",
    kind: "models",
    p1: "claude-sonnet",
    p2: "claude-opus",
    h1: "Claude Sonnet 5.5 vs Claude Opus 5.5: Quando Pagar pelo Opus?",
    seoTitle: "Claude Sonnet 5.5 vs Claude Opus 5.5 — Diferenças Práticas",
    metaDescription:
      "Entenda a diferença entre Claude Sonnet 5.5 e Claude Opus 5.5 em velocidade, custo e raciocínio para decidir qual usar na sprint.",
    verdictSummary:
      "Claude Sonnet 5.5 resolve 80% das tarefas diárias com o dobro da agilidade e custo moderado; reserve Claude Opus 5.5 para refatorações de legado crítico, auditorias e arquitetura complexa.",
    whenChooseP1:
      "Endpoints, componentes React, testes unitários e review rápido de Pull Requests.",
    whenChooseP2:
      "Sistemas legados altamente acoplados, race conditions e decisões arquiteturais de alto risco.",
  },
  {
    slug: "claude-haiku-vs-claude-sonnet",
    kind: "models",
    p1: "claude-haiku",
    p2: "claude-sonnet",
    h1: "Claude Haiku vs Claude Sonnet 5.5: Triagem vs Engenharia",
    seoTitle: "Claude Haiku vs Claude Sonnet 5.5 — Comparativo Anthropic",
    metaDescription:
      "Compare Claude Haiku e Claude Sonnet 5.5 para saber quando usar o velocista econômico da Anthropic ou o padrão ouro de código.",
    verdictSummary:
      "Use Claude Haiku para classificação, roteamento e extração barata em alto volume; suba para Claude Sonnet 5.5 sempre que precisar escrever, depurar ou revisar código de produção.",
    whenChooseP1:
      "Pipelines automatizados de CI/CD, rotulagem de tickets e extração simples.",
    whenChooseP2:
      "Desenvolvimento de features completas, debugging de stack traces e testes.",
  },
  {
    slug: "gemini-flash-vs-gemini-pro",
    kind: "models",
    p1: "gemini-flash",
    p2: "gemini-pro",
    h1: "Gemini 3.8 Flash vs Gemini 3.1 Pro: Velocidade vs Monorepo",
    seoTitle: "Gemini 3.8 Flash vs Gemini 3.1 Pro — Comparativo Google",
    metaDescription:
      "Veja quando Gemini 3.8 Flash é suficiente e quando vale usar Gemini 3.1 Pro (1M+ tokens) para algoritmos densos e repositórios inteiros.",
    verdictSummary:
      "Gemini 3.8 Flash entrega resposta relâmpago com multimodalidade completa por uma fração do custo; Gemini 3.1 Pro assume quando é necessário cruzar monorepos inteiros, diagramas e algoritmos densos.",
    whenChooseP1:
      "Agentes interativos em tempo real, leitura de vídeos/prints de UI e APIs econômicas.",
    whenChooseP2:
      "Ingerir repositórios inteiros + specs (1M+ tokens) e projetar algoritmos complexos.",
  },
  {
    slug: "claude-opus-vs-gemini-pro",
    kind: "models",
    p1: "claude-opus",
    p2: "gemini-pro",
    h1: "Claude Opus 5.5 vs Gemini 3.1 Pro: Flagships Frente a Frente",
    seoTitle: "Claude Opus 5.5 vs Gemini 3.1 Pro — Comparativo Flagship",
    metaDescription:
      "Duelo entre os flagships Claude Opus 5.5 e Gemini 3.1 Pro em raciocínio profundo, janela de contexto 1M+, multimodalidade e refatoração.",
    verdictSummary:
      "Ambos têm raciocínio 5/5: Gemini 3.1 Pro lidera em janela de contexto (1M+ tokens), multimodalidade (5/5) e velocidade relativa; Claude Opus 5.5 é imbatível como cirurgião de código legado e agentes longos.",
    whenChooseP1:
      "Refatoração profunda de código legado e loops agênticos com foco cirúrgico em código.",
    whenChooseP2:
      "Cruzar dezenas de arquivos, SQL e diagramas de infraestrutura em um único contexto gigante.",
  },
  {
    slug: "gemini-4-neon-vs-gemini-4-carbon",
    kind: "models",
    p1: "gemini-4-neon",
    p2: "gemini-4-carbon",
    h1: "Gemini 4 Neon vs Gemini 4 Carbon: Quando Trocar no Antigravity?",
    seoTitle: "Gemini 4 Neon vs Gemini 4 Carbon — Google Antigravity",
    metaDescription:
      "Entenda as diferenças entre Gemini 4 Neon (nível Extra, 512K) e Gemini 4 Carbon (1M tokens, arquitetura longa) no Antigravity.",
    verdictSummary:
      "Gemini 4 Neon é mais ágil para o dia a dia full-stack e possui o modo Extra para bugs pontuais; Gemini 4 Carbon dobra a janela para 1M tokens e foca em planejamento arquitetural de longo horizonte.",
    whenChooseP1:
      "Desenvolvimento interativo no Antigravity com flexibilidade de esforço de Low até Extra.",
    whenChooseP2:
      "Migrações grandes entre múltiplos módulos e decisões estruturais de longo prazo.",
  },
  {
    slug: "gemini-4-carbon-vs-gemini-4-argon",
    kind: "models",
    p1: "gemini-4-carbon",
    p2: "gemini-4-argon",
    h1: "Gemini 4 Carbon vs Gemini 4 Argon: Arquitetura vs Cibersegurança",
    seoTitle: "Gemini 4 Carbon vs Gemini 4 Argon — Antigravity Pesado",
    metaDescription:
      "Compare Gemini 4 Carbon e Gemini 4 Argon no Antigravity: descubra qual modelo usar para migrações de arquitetura ou auditoria de segurança e concorrência.",
    verdictSummary:
      "Com métricas equilibradas entre si, a escolha é por especialidade: Gemini 4 Carbon foca em arquitetura de longo horizonte e grandes migrações; Gemini 4 Argon é especialista em cibersegurança e race conditions.",
    whenChooseP1:
      "Sistemas distribuídos, refatorações multi-módulo e planejamento Enterprise.",
    whenChooseP2:
      "Auditoria OAuth/multi-tenant, vulnerabilidades e falhas críticas de concorrência.",
  },
  {
    slug: "antigravity-orchestrator-vs-gemini-4-neon",
    kind: "models",
    p1: "antigravity-orchestrator",
    p2: "gemini-4-neon",
    h1: "Orchestrator vs Gemini 4 Neon: Modo Dupla ou Modelo Único?",
    seoTitle: "Orchestrator vs Gemini 4 Neon — Como Usar no Antigravity",
    metaDescription:
      "Saiba quando deixar o Orchestrator coordenar Planejador + Executor automaticamente ou escolher Gemini 4 Neon diretamente no Antigravity.",
    verdictSummary:
      "O Orchestrator usa um planejador sênior e delega edições para um executor rápido, economizando cota; Gemini 4 Neon direto dá controle manual imediato dos 4 níveis de esforço (Low a Extra).",
    whenChooseP1:
      "Features completas de ponta a ponta e economia de cota Pro com replanejamento automático.",
    whenChooseP2:
      "Controle fino do nível de esforço (ex.: travar em Extra para um bug difícil).",
  },

  // =========================================================================
  // 5 DUELOS CURADOS DE CONCEITOS
  // =========================================================================
  {
    slug: "machine-learning-vs-llms",
    kind: "concepts",
    p1: "machine-learning",
    p2: "gen-ai-llms",
    h1: "Machine Learning vs LLMs (IA Generativa): Quando Usar Cada Um?",
    seoTitle: "Machine Learning vs LLMs — Diferenças na Engenharia de IA",
    metaDescription:
      "Entenda na prática quando usar Machine Learning clássico (dados tabulares e previsão barata) ou LLMs (geração de código, texto e raciocínio).",
    verdictSummary:
      "Machine Learning clássico vence em velocidade (5/5) e economia (5/5) para prever números e fraudes em dados tabulares; LLMs vencem em criação (5/5) de texto, código e resumo não estruturado.",
    whenChooseP1:
      "Previsão de churn, detecção de fraude em transações, score de crédito e dados tabulares.",
    whenChooseP2:
      "Gerar código, resumir documentos, traduzir e conversar em linguagem natural.",
  },
  {
    slug: "llms-vs-rag",
    kind: "concepts",
    p1: "gen-ai-llms",
    p2: "rag",
    h1: "LLMs Puros vs RAG (Retrieval-Augmented Generation): Qual Escolher?",
    seoTitle: "LLMs vs RAG — Como Responder com Dados Privados sem Alucinar",
    metaDescription:
      "Compare usar apenas um LLM puro ou implementar RAG com banco vetorial para responder perguntas sobre manuais, PDFs e dados atualizados da empresa.",
    verdictSummary:
      "Um LLM puro depende apenas do que aprendeu no treino; o RAG conecta o LLM a uma busca semântica nos seus documentos privados e atualizados, reduzindo alucinações com citações reais.",
    whenChooseP1:
      "Tarefas gerais de programação, escrita criativa e conhecimento público estável.",
    whenChooseP2:
      "Atendimento sobre políticas internas, base de conhecimento, PDFs e dados que mudam toda hora.",
  },
  {
    slug: "llms-vs-agentes-ia",
    kind: "concepts",
    p1: "gen-ai-llms",
    p2: "ai-agents",
    h1: "LLMs vs Agentes de IA: Resposta Única vs Autonomia com Tools",
    seoTitle: "LLMs vs Agentes de IA — Entenda a Diferença na Prática",
    metaDescription:
      "Veja a diferença entre um LLM tradicional (prompt -> resposta) e Agentes de IA que planejam, chamam ferramentas, rodam testes e se auto-corrigem.",
    verdictSummary:
      "LLMs são mais rápidos e econômicos para respostas em 1 passo; Agentes de IA têm autonomia (5/5) para planejar, chamar APIs/tools, rodar build/testes e iterar até concluir o objetivo.",
    whenChooseP1:
      "Perguntas diretas, resumos, geração pontual de código ou classificação rápida.",
    whenChooseP2:
      "Fluxos multi-etapas em IDEs, automações com APIs externas e correção iterativa de bugs.",
  },
  {
    slug: "pln-vs-rag",
    kind: "concepts",
    p1: "pln",
    p2: "rag",
    h1: "PLN (NLP) vs RAG: Entenda Como Eles se Complementam",
    seoTitle: "PLN vs RAG — Tokenização, Embeddings e Geração Aumentada",
    metaDescription:
      "Descubra a diferença entre Processamento de Linguagem Natural (PLN) e pipelines RAG, e por que embeddings são a ponte entre os dois.",
    verdictSummary:
      "PLN fornece a base de tokenização, classificação de intenção e embeddings com máxima velocidade e economia; o RAG usa esses embeddings na etapa de busca para alimentar um LLM gerador de respostas.",
    whenChooseP1:
      "Análise de sentimento, extração de entidades, roteamento de tickets e busca semântica pura.",
    whenChooseP2:
      "Gerar respostas completas e contextualizadas citando trechos da base de conhecimento.",
  },
  {
    slug: "rag-vs-agentes-ia",
    kind: "concepts",
    p1: "rag",
    p2: "ai-agents",
    h1: "RAG vs Agentes de IA: Consulta a Dados vs Ação Autônoma",
    seoTitle: "RAG vs Agentes de IA — Quando Usar Cada Arquitetura",
    metaDescription:
      "Compare RAG e Agentes de IA para decidir entre um pipeline de consulta em documentos privados ou um sistema autônomo que executa ações.",
    verdictSummary:
      "RAG é focado em consultar dados privados (5/5) com menor custo e latência previsível; Agentes de IA adicionam autonomia (5/5) para decidir ferramentas, escrever arquivos, executar comandos e agir em sistemas.",
    whenChooseP1:
      "Assistentes de Q&A sobre documentação, busca empresarial e suporte baseado em manuais.",
    whenChooseP2:
      "Automações que investigam problemas, consultam várias fontes e executam ações reais.",
  },
];

export function getDuelBySlug(slug: string): CuratedDuel | undefined {
  return CURATED_DUELS.find((d) => d.slug === slug);
}

export function findCuratedDuelByPair(
  kind: "models" | "concepts",
  a: string,
  b: string
): CuratedDuel | undefined {
  return CURATED_DUELS.find(
    (d) =>
      d.kind === kind &&
      ((d.p1 === a && d.p2 === b) || (d.p1 === b && d.p2 === a))
  );
}

export function buildDuelFaq(duel: CuratedDuel): DuelFaqItem[] {
  if (duel.kind === "models") {
    const m1 = getModelById(duel.p1) ?? AI_MODELS[0];
    const m2 = getModelById(duel.p2) ?? AI_MODELS[1];
    return [
      {
        question: `Qual é melhor entre ${m1.name} e ${m2.name}?`,
        answer: duel.verdictSummary,
      },
      {
        question: `Quando vale mais a pena usar ${m1.shortName}?`,
        answer: `${duel.whenChooseP1} Exemplo prático: ${m1.exemploRealDev}`,
      },
      {
        question: `Quando vale mais a pena usar ${m2.shortName}?`,
        answer: `${duel.whenChooseP2} Exemplo prático: ${m2.exemploRealDev}`,
      },
    ];
  }

  const c1 = getConceptById(duel.p1) ?? AI_CONCEPTS[0];
  const c2 = getConceptById(duel.p2) ?? AI_CONCEPTS[1];
  return [
    {
      question: `Qual a diferença prática entre ${c1.shortName} e ${c2.shortName}?`,
      answer: duel.verdictSummary,
    },
    {
      question: `Quando usar ${c1.shortName}?`,
      answer: `${duel.whenChooseP1} Exemplo: ${c1.miniExample}`,
    },
    {
      question: `Quando usar ${c2.shortName}?`,
      answer: `${duel.whenChooseP2} Exemplo: ${c2.miniExample}`,
    },
  ];
}

export const MODELS_PAGE_FAQ: DuelFaqItem[] = [
  {
    question: "Qual a diferença prática entre Claude e Gemini para programação?",
    answer:
      "Claude (Haiku, Sonnet 5.5, Opus 5.5) se destaca em código limpo, refatoração cirúrgica e debugging de stack traces. Gemini (3.8 Flash, 3.1 Pro, Flash-Lite e série Gemini 4 no Antigravity) se destaca em multimodalidade nativa (vídeo, áudio, prints + código), janelas massivas de 1M+ tokens e throughput econômico.",
  },
  {
    question: "Como funcionam os níveis de esforço (Low, Medium, High, Extra) no Antigravity?",
    answer:
      "No Google Antigravity, modelos Gemini 4 permitem ajustar a profundidade de raciocínio: Low prioriza velocidade e economia de cota; Medium é o equilíbrio diário; High aprofunda debug multi-arquivo (máximo para Carbon e Argon); Extra libera profundidade máxima exclusiva para 4 Neon e 4 Hydrogen.",
  },
  {
    question: "O que é o modo Orchestrator no Antigravity?",
    answer:
      "O Orchestrator combina automaticamente um Planejador de fronteira (como Neon, Carbon ou Opus) para explorar e arquitetar em modo leitura com um Executor veloz (como Hydrogen ou Sonnet) para editar arquivos e rodar testes, economizando cota Pro.",
  },
  {
    question: "Qual modelo escolher para alto volume e menor custo via API?",
    answer:
      "Para centenas de milhares de requisições simples (logs, moderação, tradução em lote, triagem JSON), escolha Gemini Flash-Lite ou Claude Haiku, ambos com velocidade e economia 5/5.",
  },
  {
    question: "Qual modelo é melhor para gerar slides e relatórios executivos?",
    answer:
      "Para gerar slides, Claude Sonnet 5.5 costuma entregar melhor storytelling executivo, copy enxuto e decks visuais em HTML/Marp/PPTX com ótimo custo. Para relatórios densos que cruzam dezenas de PDFs, planilhas e gráficos, Gemini 3.1 Pro vence pela janela de 1M+ tokens e multimodalidade nativa (e no Antigravity o Nano Banana 2 ajuda a gerar diagramas e visuais).",
  },
];

export const CONCEPTS_PAGE_FAQ: DuelFaqItem[] = [
  {
    question: "Quando usar Machine Learning clássico em vez de um LLM?",
    answer:
      "Use Machine Learning clássico sempre que o problema envolver previsão numérica, classificação ou detecção de fraude em dados tabulares/históricos. Ele custa uma fração mínima e responde em milissegundos.",
  },
  {
    question: "Qual a diferença entre LLM puro e RAG?",
    answer:
      "Um LLM puro responde apenas com o que foi treinado, podendo alucinar sobre dados recentes ou internos. O RAG (Retrieval-Augmented Generation) busca trechos reais em um banco vetorial com seus documentos privados antes de gerar a resposta.",
  },
  {
    question: "O que transforma um LLM em um Agente de IA?",
    answer:
      "Um Agente de IA opera em loop autônomo: planeja passos, chama ferramentas externas (APIs, terminal, banco de dados, leitura de arquivos), observa o resultado e se auto-corrige até concluir a meta.",
  },
  {
    question: "Qual o papel do PLN (NLP) na Engenharia de IA moderna?",
    answer:
      "O PLN continua essencial na base dos sistemas modernos: tokenização, extração de entidades, análise de sentimento e geração de embeddings que alimentam buscas semânticas e pipelines RAG.",
  },
];

export const SIMULATOR_PAGE_FAQ: DuelFaqItem[] = [
  {
    question: "Como escolher o modelo ideal para meu projeto em produção?",
    answer:
      "Avalie quatro eixos: complexidade do raciocínio (simples, diário ou arquitetura/legado), tamanho do contexto necessário (até 1M+ tokens), entrada multimodal (vídeo/áudio/prints) e prioridade (velocidade/custo vs. profundidade).",
  },
  {
    question: "Quando a janela de contexto de 1M+ tokens realmente faz diferença?",
    answer:
      "Ela é decisiva quando você precisa cruzar dezenas de arquivos de um monorepo, schemas SQL, logs longos e diagramas de infraestrutura em uma única chamada, cenário em que Gemini 3.1 Pro, Carbon e Hydrogen brilham.",
  },
  {
    question: "Posso combinar mais de um modelo na mesma aplicação?",
    answer:
      "Sim! Em produção é comum usar um modelo econômico (Flash-Lite ou Haiku) para triagem e roteamento, e acionar Sonnet 5.5, 4 Neon, 3.1 Pro ou Opus 5.5 apenas nas etapas que exigem raciocínio complexo.",
  },
];
