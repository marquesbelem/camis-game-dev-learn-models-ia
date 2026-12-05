export interface PageStrings {
  home: string;
  modelsVs: string;
  conceptsVs: string;
  whenChoose: string;
  practicalExample: string;
  relatedDuels: string;
  conceptsHeroTitle: string;
  conceptsHeroDesc: string;
  openGuideBtn: string;
  openVerdictBtn: string;
  openAnalysisCard: string;
  closeModal: string;
}

export const PAGE_STRINGS: { pt: PageStrings; en: PageStrings } = {
  pt: {
    home: "Início",
    modelsVs: "Modelos VS",
    conceptsVs: "Conceitos VS",
    whenChoose: "Quando escolher",
    practicalExample: "Exemplo prático",
    relatedDuels: "🔗 Outros Duelos Relacionados",
    conceptsHeroTitle: "⚔️ Arena de Conceitos: ML, PLN, LLMs, RAG & Agentes",
    conceptsHeroDesc:
      "Coloque arquiteturas frente a frente para descobrir quando prever com ML, consultar documentos com RAG ou agir com Agentes de IA.",
    openGuideBtn: "ℹ️ Guia rápido",
    openVerdictBtn: "🏆 Abrir Veredito",
    openAnalysisCard: "📖 Abrir análise completa",
    closeModal: "Fechar",
  },
  en: {
    home: "Home",
    modelsVs: "Models VS",
    conceptsVs: "Concepts VS",
    whenChoose: "When to choose",
    practicalExample: "Practical example",
    relatedDuels: "🔗 Other Related Duels",
    conceptsHeroTitle: "⚔️ Concepts Arena: ML, NLP, LLMs, RAG & Agents",
    conceptsHeroDesc:
      "Put architectures head to head to find out when to predict with ML, query documents with RAG or act with AI Agents.",
    openGuideBtn: "ℹ️ Quick guide",
    openVerdictBtn: "🏆 Open Verdict",
    openAnalysisCard: "📖 Open full analysis",
    closeModal: "Close",
  },
};
