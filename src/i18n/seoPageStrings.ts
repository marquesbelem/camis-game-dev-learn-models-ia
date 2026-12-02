export interface PageStrings {
  home: string;
  modelsVs: string;
  conceptsVs: string;
  whenChoose: string;
  practicalExample: string;
  relatedDuels: string;
  conceptsHeroTitle: string;
  conceptsHeroDesc: string;
}

export const PAGE_STRINGS: { pt: PageStrings; en: PageStrings } = {
  pt: {
    home: "Início",
    modelsVs: "Modelos VS",
    conceptsVs: "Conceitos VS",
    whenChoose: "Quando escolher",
    practicalExample: "Exemplo prático",
    relatedDuels: "🔗 Outros Duelos Relacionados",
    conceptsHeroTitle:
      "Arena de Conceitos de Engenharia de IA: ML, PLN, LLMs, RAG e Agentes",
    conceptsHeroDesc:
      "Coloque arquiteturas frente a frente para descobrir quando prever com ML, consultar documentos com RAG ou agir com Agentes de IA.",
  },
  en: {
    home: "Home",
    modelsVs: "Models VS",
    conceptsVs: "Concepts VS",
    whenChoose: "When to choose",
    practicalExample: "Practical example",
    relatedDuels: "🔗 Other Related Duels",
    conceptsHeroTitle:
      "AI Engineering Concepts Arena: ML, NLP, LLMs, RAG and Agents",
    conceptsHeroDesc:
      "Put architectures head to head to find out when to predict with ML, query documents with RAG or act with AI Agents.",
  },
};
