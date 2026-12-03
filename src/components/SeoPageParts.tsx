"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AI_CONCEPTS, getConceptById } from "@/data/conceptsData";
import { AI_MODELS, getModelById } from "@/data/modelsData";
import { CURATED_DUELS, getDuelBySlug } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";
import { useI18n } from "@/i18n/I18nProvider";
import { localizeConcept, localizeModel } from "@/i18n/localize";
import { PAGE_STRINGS } from "@/i18n/seoPageStrings";
import { useProgress } from "@/gamification/ProgressProvider";

function useDuelContext(slug: string) {
  const { locale } = useI18n();
  const base = getDuelBySlug(slug);
  if (!base) return null;
  const duel = localizeDuel(base, locale);
  const isModels = duel.kind === "models";

  const pick = (id: string, fallbackIdx: number) =>
    isModels
      ? localizeModel(getModelById(id as never) ?? AI_MODELS[fallbackIdx], locale)
      : localizeConcept(
          getConceptById(id as never) ?? AI_CONCEPTS[fallbackIdx],
          locale
        );
  const p1 = pick(duel.p1, 0);
  const p2 = pick(duel.p2, 1);

  const details = (spec: typeof p1): string[] =>
    "melhorPara" in spec ? spec.melhorPara : (spec as { useTags: string[] }).useTags ?? [];
  const example = (spec: typeof p1): string | undefined =>
    "exemploRealDev" in spec
      ? spec.exemploRealDev
      : (spec as { miniExample?: string }).miniExample;

  return { locale, duel, isModels, p1, p2, details, example };
}

export function DuelHeader({ slug }: { slug: string }) {
  const ctx = useDuelContext(slug);
  const { registerDeepRead } = useProgress();

  useEffect(() => {
    registerDeepRead(slug);
  }, [slug, registerDeepRead]);

  if (!ctx) return null;
  const { locale, duel, isModels, p1, p2 } = ctx;
  const s = PAGE_STRINGS[locale];
  const parentHref = isModels ? "/" : "/conceitos";
  const parentLabel = isModels ? s.modelsVs : s.conceptsVs;

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-[#E11D48]">
          {s.home}
        </Link>
        <span>/</span>
        <Link href={parentHref} className="hover:text-[#E11D48]">
          {parentLabel}
        </Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">
          {p1.shortName} vs {p2.shortName}
        </span>
      </nav>

      <header className="camis-surface-card p-5 shadow-sm sm:p-6">
        <h1 className="font-display tier-foil-title text-lg sm:text-2xl">
          {duel.h1}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {duel.verdictSummary}
        </p>
      </header>
    </>
  );
}

export function DuelAnalysis({ slug }: { slug: string }) {
  const ctx = useDuelContext(slug);
  if (!ctx) return null;
  const { locale, duel, p1, p2, details, example } = ctx;
  const s = PAGE_STRINGS[locale];
  const p1Example = example(p1);
  const p2Example = example(p2);

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <article className="camis-surface-card p-5 shadow-sm">
        <h2 className="font-display tier-foil-title text-base">
          🟦 {s.whenChoose} {p1.name}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {duel.whenChooseP1}
        </p>
        <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
          {details(p1).map((item) => (
            <li key={item}>✅ {item}</li>
          ))}
        </ul>
        {p1Example && (
          <p className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
            💡 {s.practicalExample}: {p1Example}
          </p>
        )}
      </article>

      <article className="camis-surface-card p-5 shadow-sm">
        <h2 className="font-display tier-foil-title text-base">
          🟧 {s.whenChoose} {p2.name}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {duel.whenChooseP2}
        </p>
        <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
          {details(p2).map((item) => (
            <li key={item}>✅ {item}</li>
          ))}
        </ul>
        {p2Example && (
          <p className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
            💡 {s.practicalExample}: {p2Example}
          </p>
        )}
      </article>
    </section>
  );
}

export function DuelRelated({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const s = PAGE_STRINGS[locale];
  const base = getDuelBySlug(slug);
  if (!base) return null;
  const related = CURATED_DUELS.filter(
    (d) => d.kind === base.kind && d.slug !== base.slug
  )
    .slice(0, 6)
    .map((d) => localizeDuel(d, locale));

  return (
    <section className="camis-surface-card p-5 shadow-sm sm:p-6">
      <h2 className="font-display tier-foil-title text-base sm:text-lg">
        {s.relatedDuels}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {related.map((item) => (
          <Link
            key={item.slug}
            href={`/duelo/${item.slug}`}
            className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#E11D48] hover:bg-rose-50 hover:text-[#BE123C] dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200"
          >
            {item.seoTitle.replace(/ — .+$/, "")}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ConceptsHero() {
  const { locale } = useI18n();
  const s = PAGE_STRINGS[locale];
  return (
    <div className="camis-surface-card mb-4 px-4 py-3.5 shadow-sm sm:px-5">
      <h1 className="font-display tier-foil-title text-base sm:text-xl">
        {s.conceptsHeroTitle}
      </h1>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
        {s.conceptsHeroDesc}
      </p>
    </div>
  );
}
