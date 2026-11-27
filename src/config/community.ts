/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA COMUNIDADE (PIX + LIVRO AFILIADO + LINKS DA MARCA)
 * ============================================================================
 * Edite este arquivo sempre que quiser atualizar sua chave Pix ou o link de
 * afiliado do livro recomendado. As alterações refletem automaticamente na aba
 * "Apoie & Livro" e nos cards de apoio do jogo.
 */

export const COMMUNITY_CONFIG = {
  pix: {
    // Substitua pelo valor real da sua chave Pix (e-mail, CPF/CNPJ, telefone ou aleatória)
    key: "sua-chave-pix@email.com",
    keyType: "E-mail / Chave Aleatória",
    recipientName: "Camis GameDev",
    suggestedAmounts: ["R$ 5", "R$ 15", "R$ 30", "Qualquer valor"],
    description:
      "Esta plataforma é 100% gratuita, aberta e sem anúncios invasivos. Se ela te ajudou a entender melhor IA e escolher seus modelos, considere apoiar com um café via Pix!",
  },
  affiliateBook: {
    // Substitua pelo seu link de afiliado (Amazon, Hotmart, etc.)
    affiliateUrl: "https://amzn.to/SEU-LINK-DE-AFILIADO-AQUI",
    title: "Engenharia de IA: Construindo Aplicações com Modelos de Fundação",
    subtitle: "Guia prático de LLMs, RAG, Agentes e Arquitetura em Produção",
    author: "Recomendação da Curadoria Camis GameDev",
    description:
      "Quer ir além do jogo e dominar padrões de produção para prompts, RAG, avaliação de modelos e sistemas agênticos? Este é o livro de referência que recomendamos para quem desenvolve software com IA.",
    ctaLabel: "Ver Livro Recomendado (Link de Afiliado)",
    highlights: [
      "Arquiteturas reais de RAG e bancos vetoriais",
      "Critérios de custo, latência e escolha de modelos",
      "Construção segura e avaliação de Agentes de IA",
    ],
  },
  authorLinks: {
    brandName: "Camis GameDev",
    portfolioUrl: "http://cmbelem.vercel.app/",
  },
} as const;
