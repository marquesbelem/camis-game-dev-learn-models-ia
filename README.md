# Camis AI Arena VS — Domine Modelos de IA (Claude vs. Gemini & Antigravity)

Uma aplicação web **mobile-first**, gratuita e gamificada para desenvolvedores(as) aprenderem de forma intuitiva, visual e dinâmica **para qual finalidade usar cada modelo de IA (Claude vs. Gemini)** no desenvolvimento de software, além de dominar os conceitos essenciais da Engenharia de IA moderna.

> Inspirado na didática interativa de **Learn Git Branching**, **Flexbox Froggy** e **Lightbot**, seguindo a identidade visual oficial da **Camis GameDev**.

---

## 🎯 O que você aprende no jogo

### 1. Diferenças Práticas: Claude vs. Gemini (API & Google Antigravity)
Entenda de forma cristalina quando escolher cada modelo nos dois ecossistemas:

| Família | Tier Econômico / Escala | Tier Equilibrado (Dia a Dia) | Tier Profundo / Arquitetura |
| :--- | :--- | :--- | :--- |
| **Claude (Anthropic)** | **Haiku** — Triagem rápida, classificação de logs, extração JSON e subagentes leves. | **Sonnet 5.5** — O padrão diário para código limpo, features, debugging e Executor no Antigravity. | **Opus 5.5** — Raciocínio profundo, refatoração de legado crítico e Planejador no Antigravity. |
| **Gemini (API / Série 3)** | **Flash-Lite** — Throughput máximo e menor custo por token em alto volume. | **Flash (3.8 / 3.7 / 3.6)** — Motor ágil, ótimo custo-benefício e **multimodalidade nativa** (vídeo, áudio, prints + código). | **Pro (3.1 Pro)** — Flagship para raciocínio complexo, algoritmos densos e **janela massiva (1M+ tokens)**. |
| **Gemini 4 (Google Antigravity)** | **Gemini 4 Hydrogen** — Velocidade cotidiana, todos os planos (inclusive Free) e Executor padrão. | **Gemini 4 Neon** & **Orchestrator** — Sweet spot de fronteira (até 512K, nível `Extra`) e modo dupla Planejador + Executor. | **Gemini 4 Carbon** & **Argon** — Arquitetura de longo horizonte, engenharia pesada e cibersegurança. |

> Inclui também explicação dos níveis de esforço (`Low`, `Medium`, `High`, `Extra` / `xhigh`) e do **Nano Banana 2** (geração de mockups de UI e diagramas no Antigravity).

### 2. Conceitos Essenciais de Engenharia de IA
- **Machine Learning (ML):** Previsão baseada em dados históricos/tabulares e quando ele é melhor e mais barato que um LLM.
- **Processamento de Linguagem Natural (PLN / NLP):** Tokenização, análise de intenção e embeddings para busca semântica.
- **IA Generativa & LLMs:** Janela de contexto, temperatura, previsão de tokens e como evitar alucinações.
- **RAG (Retrieval-Augmented Generation):** Busca semântica em bancos vetoriais para responder com base em documentos privados e atualizados.
- **Agentes de IA (AI Agents):** Loops autônomos de *Planejar → Chamar Ferramentas (Tools) → Observar → Auto-corrigir*.

---

## 🕹️ Recursos da Plataforma

- **Arena `Modelos VS` (1v1 Interativo):**
  - Duelos clássicos em 1 toque (*Sonnet 5.5 vs 3.8 Flash*, *4 Hydrogen vs 4 Neon*, *Opus 5.5 vs 4 Carbon*, *Orchestrator vs Opus*, *Haiku vs Flash-Lite*).
  - Seletor `Trocar ▾` integrado direto nos cards `P1` e `P2`, placar frente a frente em 5 atributos com `👑`, tags objetivas de uso e **Medidor de Esforço do Antigravity** (`Low` → `Extra`).
- **Arena `Conceitos VS` (1v1 Interativo):**
  - Compare frente a frente **Machine Learning**, **PLN**, **LLMs / GenAI**, **RAG** e **Agentes de IA** com duelos prontos, barras de atributos (`Velocidade`, `Economia`, `Criação`, `Dados Privados`, `Autonomia`) e exemplos curtos.
- **Simulador ("Qual Modelo Usar?"):** Ajuste complexidade, tamanho de contexto, formato de dados e prioridade para receber recomendações em tempo real (Claude, Gemini API/Série 3 e Google Antigravity).
- **Preferências Salvas Localmente (`localStorage`):** Suas últimas comparações e tema Claro/Escuro ficam salvos no navegador.
- **Tema Claro Padrão + Alternância Dark Mode:** Visual arredondado, legível e mobile-first (`360px+`).

---

## 🛠️ Tecnologias Utilizadas

- **Next.js (App Router)** + **React** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (transições e feedback tátil)
- **Lucide React** & **Canvas Confetti**
- **Submódulo de Marca:** `.agent/skills/cami-brand-identity` (`camis-game-dev-brand-identity-skill`)

---

## 🚀 Como Rodar Localmente

Este repositório utiliza um **submódulo Git** para a identidade visual da marca Camis GameDev.

```bash
# 1. Clone o repositório já trazendo o submódulo
git clone --recurse-submodules <URL_DO_REPOSITORIO>
cd camis-game-dev-learn-models-ia

# (Se já clonou sem --recurse-submodules, execute:)
git submodule update --init --recursive

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador (ou teste no modo responsivo do DevTools para simular um smartphone).

### 🌐 Configuração de SEO em Produção
Ao publicar (por exemplo na Vercel), a URL canônica é resolvida automaticamente via `NEXT_PUBLIC_SITE_URL` ou `VERCEL_PROJECT_PRODUCTION_URL`. Você pode configurar opcionalmente:
- `NEXT_PUBLIC_SITE_URL`: URL final do projeto (ex.: `https://seu-dominio.vercel.app`) para `sitemap.xml`, `robots.txt`, `llms.txt`, canonical e Open Graph.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: código de verificação do Google Search Console (`<meta name="google-site-verification" ... />`).
- Rotas indexáveis geradas estaticamente: `/`, `/conceitos`, `/simulador`, `/apoie`, `/llms.txt`, `/sitemap.xml`, `/robots.txt` e os comparativos `/duelo/[slug]`.

---

## 💛 Como Personalizar Pix e Link de Afiliado do Livro

A plataforma é **100% gratuita e aberta**, com uma aba dedicada (**Apoie & Livro**) para quem desejar contribuir via Pix ou conhecer o livro recomendado.

Para configurar seus dados reais, edite apenas o arquivo central:

- **[src/config/community.ts](src/config/community.ts)**
  - `COMMUNITY_CONFIG.pix.key` → sua chave Pix (e-mail, telefone, CPF/CNPJ ou chave aleatória)
  - `COMMUNITY_CONFIG.affiliateBook.affiliateUrl` → seu link de afiliado do livro
  - `COMMUNITY_CONFIG.affiliateBook.title` / `description` → detalhes do livro recomendado

---

## 📄 Créditos

Desenvolvido por [Camis GameDev](http://cmbelem.vercel.app/)
