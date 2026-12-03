# AI Arena VS — Domine Modelos de IA (Claude vs. Gemini & Antigravity)

Uma aplicação web **mobile-first**, gratuita e gamificada para desenvolvedores(as) aprenderem de forma intuitiva, visual e dinâmica **para qual finalidade usar cada modelo de IA (Claude vs. Gemini & Google Antigravity)** no desenvolvimento de software, além de dominar os conceitos essenciais da Engenharia de IA moderna.

> Inspirado na didática interativa de **Learn Git Branching**, **Flexbox Froggy** e **Lightbot**, seguindo a identidade visual oficial da **Camis GameDev**.

---

## 🎯 O que você aprende no jogo

### 1. Diferenças Práticas: Claude vs. Gemini (API & Google Antigravity)
Entenda de forma cristalina quando escolher cada modelo nos dois ecossistemas:

| Família | Tier Econômico / Escala | Tier Equilibrado (Dia a Dia) | Tier Profundo / Arquitetura |
| :--- | :--- | :--- | :--- |
| **Claude (Anthropic)** | **Haiku** — Triagem rápida, classificação de logs, extração JSON e subagentes leves. | **Sonnet 5.5** — O padrão diário para código limpo, features, debugging e Executor no Antigravity. | **Opus 5.5** — Raciocínio profundo, refatoração de legado crítico e Planejador no Antigravity. |
| **Gemini (API / Série 3)** | **Flash-Lite** — Throughput máximo e menor custo por token em alto volume. | **Flash (3.8 / 3.7)** — Motor ágil, ótimo custo-benefício e **multimodalidade nativa** (vídeo, áudio, prints + código). | **Pro (3.1 Pro)** — Flagship para raciocínio complexo, algoritmos densos e **janela massiva (1M+ tokens)**. |
| **Gemini 4 (Google Antigravity)** | **Gemini 4 Hydrogen** — Velocidade cotidiana, todos os planos (inclusive Free) e Executor padrão. | **Gemini 4 Neon** & **Orchestrator** — Sweet spot de fronteira (até 512K, nível `Extra`) e modo dupla Planejador + Executor. | **Gemini 4 Carbon** & **Argon** — Arquitetura de longo horizonte, engenharia pesada e cibersegurança. |

> O **Medidor de Esforço (`Antigravity Thinking`: `Low`, `Medium`, `High`, `Extra`)** é vinculado em tempo real aos modelos Gemini 4 na Arena — recalculando **Velocidade**, **Raciocínio**, **Economia**, deltas e coroas de vitória (com trava automática em `High` para `4 Carbon` e `4 Argon`), além de explicar o **Nano Banana 2** (geração automática de mockups de UI e diagramas no Antigravity).

### 2. Conceitos Essenciais de Engenharia de IA
- **Machine Learning (ML):** Previsão baseada em dados históricos/tabulares e quando ele é melhor e mais barato que um LLM.
- **Processamento de Linguagem Natural (PLN / NLP):** Tokenização, análise de intenção e embeddings para busca semântica.
- **IA Generativa & LLMs:** Janela de contexto, temperatura, previsão de tokens e como evitar alucinações.
- **RAG (Retrieval-Augmented Generation):** Busca semântica em bancos vetoriais para responder com base em documentos privados e atualizados.
- **Agentes de IA (AI Agents):** Loops autônomos de *Planejar → Chamar Ferramentas (Tools) → Observar → Auto-corrigir*.

---

## 🕹️ Recursos da Plataforma

- **Arena `Modelos VS` (`/`):**
  - Duelos clássicos em 1 toque (*Sonnet 5.5 vs 3.8 Flash*, *Slides & Relatórios: Sonnet 5.5 vs 3.1 Pro*, *4 Hydrogen vs 4 Neon*, *Opus 5.5 vs 4 Carbon*, *Orchestrator vs Opus*, *Haiku vs Flash-Lite*).
  - Seletor `Trocar ▾` integrado nos cards `P1` e `P2`, selos de status de Thinking nos cards, placar frente a frente em 5 atributos com `👑` e deltas ao vivo, além do **Medidor de Esforço do Antigravity** (`Low` → `Extra`) vinculado aos lutadores.
  - Barra **`🔗 Compartilhar Duelo`** (`navigator.share` ou cópia para o clipboard com URL canônica `/duelo/[slug]` ou `?p1=&p2=`), card de **Veredito Rápido** na arena, atalho **`📄 Ver análise completa`**, catálogo completo dos 11 modelos e FAQ em acordeões nativos (`<details>`).
- **Arena `Conceitos VS` (`/conceitos`):**
  - Compare frente a frente **Machine Learning**, **PLN**, **LLMs / GenAI**, **RAG** e **Agentes de IA** com duelos prontos, barras de atributos (`Velocidade`, `Economia`, `Criação`, `Dados Privados`, `Autonomia`), compartilhamento de duelo, guia completo dos 5 conceitos e FAQ.
- **19 Páginas Estáticas de Duelos (`/duelo/[slug]`):**
  - 14 comparativos curados de Modelos + 5 de Conceitos pré-renderizados via SSG com veredito direto, Arena interativa pré-carregada, análise editorial lado a lado (*Quando escolher P1 vs P2*), breadcrumbs navegáveis, FAQ específico e card Open Graph `1200x630` exclusivo por duelo.
- **Simulador — "Qual Modelo Usar?" (`/simulador`):**
  - Ajuste complexidade, tamanho de contexto, multimodalidade e prioridade para receber recomendação tripla em tempo real (**Claude**, **Gemini API** e **Google Antigravity**), acompanhada de guia de critérios arquiteturais e FAQ.
- **Apoie & Livro Recomendado (`/apoie` + Card Compacto no Rodapé):**
  - Card compacto de apoio via Pix (`camisgamedev@gmail.com`) com cópia em 1 toque e agradecimento do mascote posicionado antes do rodapé oficial, além da página `/apoie` com curadoria de livro técnico de Engenharia de IA (`rel="sponsored noopener noreferrer"`).
- **Motor de Gamificação Camis GameDev (Troféu Vivo & Everyday RPG):**
  - **Identidade Tema 2 (Roblox Crimson `#E11D48`)** com Tema Claro padrão, toggle Dark Mode, suporte bilíngue (`PT | EN`) e efeitos sonoros (Kit Suave opt-in, desligado por padrão).
  - **6 Tiers Evolutivos (Curva Rápida: Bronze `0` → Prata `50` → Ouro `150` → Platina `350` → Diamante `750` → Lendário `1.500+ XP` + Estrelas de Prestígio)** com tipografia *Foil Shimmer* e superfícies dinâmicas aplicadas em todo o projeto, além de **8 Conquistas** em **4 slots cosméticos automáticos** (Título, Aura, Selo de Canto e Celebração) e cerimônia de Tier-Up.
  - **Gameplay & Retenção:** **Combo (`1.0x–1.5x`)**, **Meta Diária (`75%`/`100%`) + Crítico `2x` + Missões c/ `🎲 Reroll` + 3 Cartas Douradas**, **Mascote Vivo Contextual + Modo Fogueira Anti-Burnout** e **Ímã de Gemas `.io` + Mini-Avatares no cursor + Modo Horda 35s** (`.io` × *Vampire Survivors*).

---

## 🗺️ Rotas, SEO & GEO (Buscadores de IA)

A aplicação utiliza **Next.js App Router** com pré-renderização estática (SSG), dados estruturados e otimização para buscadores tradicionais e motores de resposta por IA (GEO):

- **Rotas principais:** `/` (Modelos VS), `/conceitos`, `/simulador`, `/apoie` e `/duelo/[slug]` (19 rotas estáticas via `generateStaticParams`).
- **Dados Estruturados (JSON-LD):** `Organization` e `WebApplication` globais, `ItemList` + `FAQPage` nas arenas/simulador e `BreadcrumbList` + `FAQPage` nas páginas de duelo.
- **Open Graph Dinâmico (`next/og`):** Imagem institucional em `/opengraph-image` e cards `1200x630` personalizados por duelo em `/duelo/[slug]/opengraph-image`.
- **Descoberta & Indexação:** `/sitemap.xml`, `/robots.txt` (liberando crawlers tradicionais e bots de IA como `GPTBot`, `ClaudeBot`, `PerplexityBot` e `Google-Extended`) e `/llms.txt` em Markdown estruturado.

---

## 🛠️ Tecnologias Utilizadas

- **Next.js 16 (App Router / Turbopack)** + **React 19** + **TypeScript**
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

# 4. Verificação de tipos e build de produção
npm run typecheck
npm run build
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
