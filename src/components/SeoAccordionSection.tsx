"use client";

import React from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { SEO_STRINGS } from "@/i18n/seoStrings";
import { useLocalizedConcepts, useLocalizedModels } from "@/i18n/useLocalized";
import { CURATED_DUELS } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Renders **bold** markers as <strong>. */
function renderBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export function ModelsSeoCatalog() {
  const { locale } = useI18n();
  const s = SEO_STRINGS[locale];
  const models = useLocalizedModels();
  const modelDuels = CURATED_DUELS.filter((d) => d.kind === "models").map((d) =>
    localizeDuel(d, locale)
  );

  return (
    <div className="mt-6 space-y-5">
      {/* Links internos para páginas de duelos populares */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
          {s.modelsDuelsTitle}
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          {s.modelsDuelsDesc}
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
                {s.catalogTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {s.catalogHint}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-[#0082B8] dark:bg-sky-950/60 dark:text-sky-300">
              {s.catalogCta}
            </span>
          </div>
        </summary>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {models.map((model) => (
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
                {model.thinkingLevels
                  ? ` • ${s.thinking}: ${model.thinkingLevels}`
                  : ""}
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
                💡 {s.devExample}: {model.exemploRealDev}
              </p>
            </article>
          ))}
        </div>
      </details>
    </div>
  );
}

export function ConceptsSeoCatalog() {
  const { locale } = useI18n();
  const s = SEO_STRINGS[locale];
  const concepts = useLocalizedConcepts();
  const conceptDuels = CURATED_DUELS.filter((d) => d.kind === "concepts").map(
    (d) => localizeDuel(d, locale)
  );

  return (
    <div className="mt-6 space-y-5">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
          {s.conceptsDuelsTitle}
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
                {s.conceptsGuideTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {s.conceptsGuideHint}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-purple-50 px-3 py-1 text-xs font-extrabold text-[#6129E0] dark:bg-purple-950/50 dark:text-purple-300">
              {s.conceptsGuideCta}
            </span>
          </div>
        </summary>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {concepts.map((concept) => (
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
                💡 {s.conceptExample}: {concept.miniExample}
              </p>
            </article>
          ))}
        </div>
      </details>
    </div>
  );
}

export function SimulatorSeoGuide() {
  const { locale } = useI18n();
  const s = SEO_STRINGS[locale];
  const featuredDuels = CURATED_DUELS.slice(0, 6).map((d) =>
    localizeDuel(d, locale)
  );

  return (
    <div className="mt-6 space-y-5">
      <details className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <summary className="cursor-pointer list-none">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
                {s.criteriaTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {s.criteriaHint}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-[#0082B8] dark:bg-sky-950/60 dark:text-sky-300">
              {s.criteriaCta}
            </span>
          </div>
        </summary>
        <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {s.criteriaRules.map((rule) => (
            <p key={rule}>{renderBold(rule)}</p>
          ))}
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
    </div>
  );
}
