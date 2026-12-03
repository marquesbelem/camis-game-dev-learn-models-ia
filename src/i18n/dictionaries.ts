export type Locale = "pt" | "en";

export const DEFAULT_LOCALE: Locale = "pt";

const pt = {
  "brand.name": "AI Arena VS",
  "header.tagline": "Claude • Gemini • Antigravity • Conceitos",
  "nav.aria": "Navegação principal",
  "nav.ariaMobile": "Navegação mobile",
  "nav.models": "Modelos VS",
  "nav.modelsShort": "Modelos",
  "nav.concepts": "Conceitos VS",
  "nav.conceptsShort": "Conceitos",
  "nav.simulator": "Simulador",
  "nav.simulatorShort": "Simulador",
  "nav.support": "Apoie & Livro",
  "nav.supportShort": "Apoie",
  "theme.toLight": "Ativar Tema Claro",
  "theme.toDark": "Ativar Tema Escuro",
  "sfx.on": "Desativar efeitos sonoros",
  "sfx.off": "Ativar efeitos sonoros",
  "lang.aria": "Idioma",
  "lang.pt": "Português (Brasil)",
  "lang.en": "English",
  "footer.title": "AI Arena VS • Plataforma Educacional Gratuita",
  "footer.subtitle":
    "Comparativos diretos Claude vs. Gemini, Antigravity e Conceitos de IA",
  "footer.logoAlt": "Logotipo Camis GameDev",
  "footer.support": "💛 Apoiar com Pix ou Livro Recomendado",
  "footer.developedBy": "Desenvolvido por",
  "home.title": "Comparador de Modelos de IA: Claude vs. Gemini & Antigravity",
  "home.subtitle":
    "Compare velocidade, raciocínio, economia, multimodalidade e níveis de esforço (Low a Extra) para escolher o modelo ideal em segundos.",
  "hud.level": "Nível",
  "hud.xp": "XP",
  "hud.streak": "Sequência",
  "hud.streakDays": "{n} dia(s) seguidos",
  "hud.progressAria": "Progresso de XP rumo ao próximo nível",
  "hud.levelUp": "Nível {n} alcançado!",
  "hud.newDuel": "+{n} XP por explorar um novo duelo",
  "hud.rpgPanel": "Abrir painel RPG",
  "hud.cursorOn": "Desativar mini-avatares no cursor",
  "hud.cursorOff": "Ativar mini-avatares no cursor",
  "hud.showAvatarCard": "Mostrar card do avatar",
  "hud.hideAvatarCard": "Ocultar card do avatar",
  "community.badge": "Projeto Aberto & Gratuito",
  "community.title": "Apoie com qualquer valor via Pix",
  "community.pixDescription":
    "Esta plataforma é 100% gratuita, aberta e sem anúncios invasivos (apoiar é voluntário e não concede XP ou vantagens no jogo). Se ela te ajudou a entender melhor IA e escolher seus modelos, considere apoiar com um café via Pix!",
  "community.keyLabel": "Chave ({type})",
  "community.keyType": "E-mail",
  "community.copied": "✓ Chave Pix copiada!",
  "community.copy": "Copiar chave Pix",
  "community.bookBadge": "Leitura Recomendada (Afiliado)",
  "community.bookTitle":
    "Engenharia de IA: Construindo Aplicações com Modelos de Fundação",
  "community.bookSubtitle":
    "Guia prático de LLMs, RAG, Agentes e Arquitetura em Produção",
  "community.bookDescription":
    "Quer ir além do jogo e dominar padrões de produção para prompts, RAG, avaliação de modelos e sistemas agênticos? Este é o livro de referência que recomendamos para quem desenvolve software com IA.",
  "community.bookCta": "Ver Livro Recomendado (Link de Afiliado)",
  "community.bookHighlight1": "Arquiteturas reais de RAG e bancos vetoriais",
  "community.bookHighlight2": "Critérios de custo, latência e escolha de modelos",
  "community.bookHighlight3": "Construção segura e avaliação de Agentes de IA",
} as const;

export type TranslationKey = keyof typeof pt;

const en: Record<TranslationKey, string> = {
  "brand.name": "AI Arena VS",
  "header.tagline": "Claude • Gemini • Antigravity • Concepts",
  "nav.aria": "Main navigation",
  "nav.ariaMobile": "Mobile navigation",
  "nav.models": "Models VS",
  "nav.modelsShort": "Models",
  "nav.concepts": "Concepts VS",
  "nav.conceptsShort": "Concepts",
  "nav.simulator": "Simulator",
  "nav.simulatorShort": "Simulator",
  "nav.support": "Support & Book",
  "nav.supportShort": "Support",
  "theme.toLight": "Switch to Light Theme",
  "theme.toDark": "Switch to Dark Theme",
  "sfx.on": "Turn sound effects off",
  "sfx.off": "Turn sound effects on",
  "lang.aria": "Language",
  "lang.pt": "Português (Brasil)",
  "lang.en": "English",
  "footer.title": "AI Arena VS • Free Educational Platform",
  "footer.subtitle":
    "Head-to-head Claude vs. Gemini comparisons, Antigravity and AI Concepts",
  "footer.logoAlt": "Camis GameDev logo",
  "footer.support": "💛 Support via Pix or Recommended Book",
  "footer.developedBy": "Developed by",
  "home.title": "AI Model Comparator: Claude vs. Gemini & Antigravity",
  "home.subtitle":
    "Compare speed, reasoning, cost efficiency, multimodality and effort levels (Low to Extra) to pick the right model in seconds.",
  "hud.level": "Level",
  "hud.xp": "XP",
  "hud.streak": "Streak",
  "hud.streakDays": "{n} day(s) in a row",
  "hud.progressAria": "XP progress toward the next level",
  "hud.levelUp": "Level {n} reached!",
  "hud.newDuel": "+{n} XP for exploring a new duel",
  "hud.rpgPanel": "Open RPG deck",
  "hud.cursorOn": "Disable cursor mini-avatars",
  "hud.cursorOff": "Enable cursor mini-avatars",
  "hud.showAvatarCard": "Show avatar card",
  "hud.hideAvatarCard": "Hide avatar card",
  "community.badge": "Open & Free Project",
  "community.title": "Support via Pix (Brazil)",
  "community.pixDescription":
    "This platform is 100% free, open and ad-free (supporting is voluntary and grants no XP or in-game perks). If it helped you understand AI better and choose your models, consider buying me a coffee via Pix!",
  "community.keyLabel": "Key ({type})",
  "community.keyType": "E-mail",
  "community.copied": "✓ Pix key copied!",
  "community.copy": "Copy Pix key",
  "community.bookBadge": "Recommended Reading (Affiliate)",
  "community.bookTitle":
    "AI Engineering: Building Applications with Foundation Models",
  "community.bookSubtitle":
    "A practical guide to LLMs, RAG, Agents and Production Architecture",
  "community.bookDescription":
    "Want to go beyond the game and master production patterns for prompts, RAG, model evaluation and agentic systems? This is the reference book we recommend for anyone building software with AI.",
  "community.bookCta": "See Recommended Book (Affiliate Link)",
  "community.bookHighlight1": "Real-world RAG architectures and vector databases",
  "community.bookHighlight2": "Cost, latency and model selection criteria",
  "community.bookHighlight3": "Safe construction and evaluation of AI Agents",
};

export const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = {
  pt,
  en,
};
