import React from "react";
import Link from "next/link";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { AI_MODELS } from "@/data/modelsData";
import {
  CONCEPTS_PAGE_FAQ,
  CURATED_DUELS,
  DuelFaqItem,
  MODELS_PAGE_FAQ,
  SIMULATOR_PAGE_FAQ,
} from "@/data/seoData";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqAccordionList({
  title,
  items,
}: {
  title: string;
  items: DuelFaqItem[];
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
        {title}
      </h2>
      <div className="mt-3 space-y-2.5">
        {items.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <summary className="cursor-pointer list-none text-xs font-extrabold text-slate-900 sm:text-sm dark:text-white">
              <span className="flex items-center justify-between gap-2">
                <span>{item.question}</span>
                <span className="shrink-0 text-[#00A1E0] transition-transform group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ModelsSeoCatalog() {
  const modelDuels = CURATED_DUELS.filter((d) => d.kind === "models");

  return (
    <div className="mt-6 space-y-5">
      {/* Links internos para páginas de duelos populares */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
          ⚔️ Comparativos Diretos Populares (Modelos)
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          Acesse análises detalhadas e vereditos práticos para os duelos mais
          buscados entre Claude, Gemini API e Google Antigravity Gemini 4.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {modelDuels.map((duel) => (
            <Link
              key={duel.slug}
              href={`/duelo/${duel.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#00A1E0] hover:bg-[#F0FAFE] hover:text-[#0082B8] dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              {duel.seoTitle.replace(/ — .+$/, "")}
            </Link>
          ))}
        </div>
      </section>

      {/* Catálogo completo indexável em acordeão nativo */}
      <details className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <summary className="cursor-pointer list-none">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
                📚 Catálogo Completo dos 11 Modelos de IA (Claude, Gemini &
                Antigravity)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Toque para expandir as fichas técnicas completas, casos de uso e
                exemplos reais de desenvolvimento.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-[#0082B8] dark:bg-sky-950/60 dark:text-sky-300">
              Ver fichas
            </span>
          </div>
        </summary>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {AI_MODELS.map((model) => (
            <article
              key={model.id}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm text-slate-900 dark:text-white">
                  {model.name}
                </h3>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#0082B8] ring-1 ring-slate-200 dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-700">
                  {model.contextWindowLabel}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {model.tierLabel}
                {model.thinkingLevels ? ` • Thinking: ${model.thinkingLevels}` : ""}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {model.summary}
              </p>
              <ul className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {model.melhorPara.map((item) => (
                  <li key={item}>✅ {item}</li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                💡 Exemplo dev: {model.exemploRealDev}
              </p>
            </article>
          ))}
        </div>
      </details>

      <FaqAccordionList
        title="❓ Perguntas Frequentes sobre Claude, Gemini e Antigravity"
        items={MODELS_PAGE_FAQ}
      />
    </div>
  );
}

export function ConceptsSeoCatalog() {
  const conceptDuels = CURATED_DUELS.filter((d) => d.kind === "concepts");

  return (
    <div className="mt-6 space-y-5">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
          🧠 Duelos Populares entre Conceitos de Engenharia de IA
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {conceptDuels.map((duel) => (
            <Link
              key={duel.slug}
              href={`/duelo/${duel.slug}`}
              className="rounded-full border border-purple-200 bg-purple-50/70 px-3.5 py-1.5 text-xs font-bold text-[#6129E0] transition-colors hover:border-[#6129E0] hover:bg-purple-100 dark:border-purple-900/50 dark:bg-purple-950/30 dark:text-purple-300 dark:hover:border-purple-400"
            >
              {duel.seoTitle.replace(/ — .+$/, "")}
            </Link>
          ))}
        </div>
      </section>

      <details className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <summary className="cursor-pointer list-none">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
                📖 Guia Completo: ML, PLN, LLMs, RAG e Agentes de IA
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Toque para ver o resumo prático, casos ideais e exemplos reais de
                cada arquitetura.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-purple-50 px-3 py-1 text-xs font-extrabold text-[#6129E0] dark:bg-purple-950/50 dark:text-purple-300">
              Ver guia
            </span>
          </div>
        </summary>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {AI_CONCEPTS.map((concept) => (
            <article
              key={concept.id}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm text-slate-900 dark:text-white">
                  {concept.name}
                </h3>
                <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold text-[#6129E0] dark:bg-purple-950/60 dark:text-purple-300">
                  {concept.shortTag}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {concept.roleLabel}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {concept.oneLiner}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                💡 Ex.: {concept.miniExample}
              </p>
            </article>
          ))}
        </div>
      </details>

      <FaqAccordionList
        title="❓ Perguntas Frequentes sobre Arquiteturas de IA"
        items={CONCEPTS_PAGE_FAQ}
      />
    </div>
  );
}

export function SimulatorSeoGuide() {
  const featuredDuels = CURATED_DUELS.slice(0, 6);

  return (
    <div className="mt-6 space-y-5">
      <details className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <summary className="cursor-pointer list-none">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
                🧭 Critérios de Arquitetura: Como Escolher o Modelo Certo
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Toque para ver as regras práticas de decisão entre Claude,
                Gemini API e Antigravity Gemini 4.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-[#0082B8] dark:bg-sky-950/60 dark:text-sky-300">
              Ver regras
            </span>
          </div>
        </summary>
        <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          <p>
            <strong>1. Alto volume e custo mínimo:</strong> use{" "}
            <strong>Gemini Flash-Lite</strong> ou <strong>Claude Haiku</strong>{" "}
            para logs, moderação, extração JSON e triagem.
          </p>
          <p>
            <strong>2. Sprint diária e multimodalidade:</strong>{" "}
            <strong>Claude Sonnet 5.5</strong> e{" "}
            <strong>Gemini 3.8 Flash</strong> (ou <strong>4 Hydrogen</strong> e{" "}
            <strong>4 Neon</strong> no Antigravity) entregam o melhor equilíbrio.
          </p>
          <p>
            <strong>3. Arquitetura, legado e segurança:</strong>{" "}
            <strong>Claude Opus 5.5</strong>, <strong>Gemini 3.1 Pro</strong>,{" "}
            <strong>4 Carbon</strong> e <strong>4 Argon</strong> oferecem
            raciocínio profundo e contextos extensos.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {featuredDuels.map((duel) => (
            <Link
              key={duel.slug}
              href={`/duelo/${duel.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 transition-colors hover:border-[#00A1E0] hover:text-[#0082B8] dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200"
            >
              {duel.seoTitle.replace(/ — .+$/, "")}
            </Link>
          ))}
        </div>
      </details>

      <FaqAccordionList
        title="❓ Dúvidas Frequentes sobre Escolha de Modelos"
        items={SIMULATOR_PAGE_FAQ}
      />
    </div>
  );
}
