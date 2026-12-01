import { ConceptSpec } from "@/types/game";

export const AI_CONCEPTS: ConceptSpec[] = [
  {
    id: "machine-learning",
    name: "Machine Learning (ML)",
    shortName: "Machine Learning",
    shortTag: "Previsão Tabular",
    roleLabel: "DADOS HISTÓRICOS • MS",
    oneLiner:
      "Aprende regras matemáticas em dados históricos para prever números em milissegundos.",
    useTags: ["Detectar fraude", "Prever churn", "Recomendação"],
    avoidTags: ["Gerar código", "Conversar em texto"],
    miniExample: "Score de fraude no checkout em 2ms com custo quase zero.",
    metrics: {
      velocidade: 5,
      economia: 5,
      criacao: 1,
      dadosPrivados: 4,
      autonomia: 2,
    },
  },
  {
    id: "pln",
    name: "Processamento de Linguagem Natural (PLN)",
    shortName: "PLN (NLP)",
    shortTag: "Texto ↔ Vetores",
    roleLabel: "EMBEDDINGS • SEMÂNTICA",
    oneLiner:
      "Traduz linguagem humana em tokens e vetores numéricos para busca por significado.",
    useTags: ["Busca semântica", "Sentimento", "Extrair entidades"],
    avoidTags: ["Criar sistema do zero", "Agir em terminal"],
    miniExample: "'Entrar na conta' encontra 'Redefinir login' por vetor.",
    metrics: {
      velocidade: 5,
      economia: 5,
      criacao: 2,
      dadosPrivados: 3,
      autonomia: 2,
    },
  },
  {
    id: "gen-ai-llms",
    name: "IA Generativa & LLMs",
    shortName: "LLMs / GenAI",
    shortTag: "Geração & Código",
    roleLabel: "TOKENS • CONTEXTO",
    oneLiner:
      "Prevê o próximo token para gerar código, texto e planos dentro da Janela de Contexto.",
    useTags: ["Gerar código", "Refatorar", "Explicar erros"],
    avoidTags: ["Base privada sem contexto", "Score tabular simples"],
    miniExample: "Gerar componente React + testes a partir de um prompt claro.",
    metrics: {
      velocidade: 3,
      economia: 3,
      criacao: 5,
      dadosPrivados: 2,
      autonomia: 2,
    },
  },
  {
    id: "rag",
    name: "RAG (Retrieval-Augmented Generation)",
    shortName: "RAG",
    shortTag: "Consulta Vetorial",
    roleLabel: "BASE PRIVADA • FONTES",
    oneLiner:
      "Busca apenas os trechos relevantes da sua base privada antes do LLM responder.",
    useTags: ["Docs internos", "Base viva", "Alto tráfego"],
    avoidTags: ["Arquivo único pequeno", "Previsão numérica"],
    miniExample: "Suporte consulta 3KB da Wiki em vez de colar 600 páginas.",
    metrics: {
      velocidade: 4,
      economia: 4,
      criacao: 4,
      dadosPrivados: 5,
      autonomia: 3,
    },
  },
  {
    id: "ai-agents",
    name: "Agentes de IA (AI Agents)",
    shortName: "Agentes de IA",
    shortTag: "Loop & Ferramentas",
    roleLabel: "AUTONOMIA • TERMINAL/APIS",
    oneLiner:
      "LLM em loop que planeja, usa ferramentas (terminal/APIs), lê erros e se auto-corrige.",
    useTags: ["Corrigir testes", "Multi-arquivo", "Automação IDE"],
    avoidTags: ["Pergunta simples de 1 passo", "Triagem barata em lote"],
    miniExample: "Edita código, roda `npm test`, vê erro e corrige sozinho.",
    metrics: {
      velocidade: 2,
      economia: 2,
      criacao: 5,
      dadosPrivados: 4,
      autonomia: 5,
    },
  },
];

export function getConceptById(id: string): ConceptSpec | undefined {
  return AI_CONCEPTS.find((c) => c.id === id);
}
