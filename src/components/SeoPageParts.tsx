"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Info, Trophy } from "lucide-react";
import {
  ArenaPopupModal,
  DuelVerdictModalContent,
} from "@/components/ArenaPopupModal";
import { ConceptAvatar, ModelAvatar } from "@/components/FighterAvatar";
import { AI_CONCEPTS, getConceptById } from "@/data/conceptsData";
import { AI_MODELS, getModelById } from "@/data/modelsData";
import { CURATED_DUELS, getDuelBySlug } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { CODEX_STRINGS } from "@/i18n/codexStrings";
import { localizeConcept, localizeModel } from "@/i18n/localize";
import { PAGE_STRINGS } from "@/i18n/seoPageStrings";
import { useLocalizedConcepts, useLocalizedModels } from "@/i18n/useLocalized";
import { AIModelSpec, ConceptId, ConceptSpec, ModelId } from "@/types/game";
import { playTapSfx } from "@/utils/soundEffects";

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
    "melhorPara" in spec
      ? spec.melhorPara
      : (spec as { useTags: string[] }).useTags ?? [];
  const example = (spec: typeof p1): string | undefined =>
    "exemploRealDev" in spec
      ? spec.exemploRealDev
      : (spec as { miniExample?: string }).miniExample;

  return { locale, duel, isModels, p1, p2, details, example };
}

export function DuelHeader({ slug }: { slug: string }) {
  const ctx = useDuelContext(slug);
  const { registerDeepRead } = useProgress();
  const [verdictOpen, setVerdictOpen] = useState(false);

  useEffect(() => {
    registerDeepRead(slug);
  }, [slug, registerDeepRead]);

  if (!ctx) return null;
  const { locale, duel, isModels, p1, p2 } = ctx;
  const s = PAGE_STRINGS[locale];
  const cs = CODEX_STRINGS[locale];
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

      <header className="camis-surface-card flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 shadow-sm sm:px-5">
        <h1 className="font-display tier-foil-title text-base sm:text-xl">
          {duel.h1}
        </h1>
        <button
          type="button"
          onClick={(e) => {
            playTapSfx();
            registerDeepRead(`verdict:${duel.slug}`, e.currentTarget);
            setVerdictOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E11D48] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-[#BE123C] active:scale-95"
        >
          <Trophy className="h-3.5 w-3.5" />
          <span>{s.openVerdictBtn}</span>
        </button>
      </header>

      <ArenaPopupModal
        open={verdictOpen}
        onClose={() => setVerdictOpen(false)}
        title={duel.h1}
        badge={isModels ? cs.arenaBadgeModels : cs.arenaBadgeConcepts}
        accentColor={isModels ? "crimson" : "purple"}
        closeLabel={s.closeModal}
      >
        <DuelVerdictModalContent duel={duel} p1={p1} p2={p2} />
      </ArenaPopupModal>
    </>
  );
}

export function DuelAnalysis({ slug }: { slug: string }) {
  const ctx = useDuelContext(slug);
  const { registerDeepRead } = useProgress();
  const [activeSide, setActiveSide] = useState<"p1" | "p2" | null>(null);

  if (!ctx) return null;
  const { locale, duel, isModels, p1, p2, details, example } = ctx;
  const s = PAGE_STRINGS[locale];
  const p1Details = details(p1);
  const p2Details = details(p2);
  const p1Example = example(p1);
  const p2Example = example(p2);

  const activeSpec = activeSide === "p1" ? p1 : activeSide === "p2" ? p2 : null;
  const activeTip =
    activeSide === "p1"
      ? duel.whenChooseP1
      : activeSide === "p2"
        ? duel.whenChooseP2
        : "";
  const activeDetails = activeSide === "p1" ? p1Details : p2Details;
  const activeExample = activeSide === "p1" ? p1Example : p2Example;

  return (
    <>
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={(e) => {
            playTapSfx();
            registerDeepRead(`analysis:${duel.slug}:p1`, e.currentTarget);
            setActiveSide("p1");
          }}
          className="camis-surface-card group flex flex-col justify-between p-4 text-left shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.99] sm:p-5"
        >
          <div className="flex items-center gap-3">
            {isModels ? (
              <ModelAvatar modelId={(p1 as AIModelSpec).id} size="md" />
            ) : (
              <ConceptAvatar conceptId={(p1 as ConceptSpec).id} size="md" />
            )}
            <div className="min-w-0">
              <h2 className="font-display tier-foil-title text-sm sm:text-base">
                {isModels ? "🟦" : "🟣"} {s.whenChoose} {p1.shortName}
              </h2>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {p1.useTags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    ✅ {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-extrabold text-[#BE123C] group-hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300">
            <BookOpen className="h-3 w-3" />
            {s.openAnalysisCard}
          </span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            playTapSfx();
            registerDeepRead(`analysis:${duel.slug}:p2`, e.currentTarget);
            setActiveSide("p2");
          }}
          className="camis-surface-card group flex flex-col justify-between p-4 text-left shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.99] sm:p-5"
        >
          <div className="flex items-center gap-3">
            {isModels ? (
              <ModelAvatar modelId={(p2 as AIModelSpec).id} size="md" flip />
            ) : (
              <ConceptAvatar conceptId={(p2 as ConceptSpec).id} size="md" />
            )}
            <div className="min-w-0">
              <h2 className="font-display tier-foil-title text-sm sm:text-base">
                {isModels ? "🟧" : "🟦"} {s.whenChoose} {p2.shortName}
              </h2>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {p2.useTags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    ✅ {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-extrabold text-[#BE123C] group-hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300">
            <BookOpen className="h-3 w-3" />
            {s.openAnalysisCard}
          </span>
        </button>
      </section>

      <ArenaPopupModal
        open={Boolean(activeSpec)}
        onClose={() => setActiveSide(null)}
        title={activeSpec ? `${s.whenChoose} ${activeSpec.name}` : ""}
        badge={activeSpec?.shortName}
        accentColor={
          activeSide === "p1"
            ? isModels
              ? "blue"
              : "purple"
            : isModels
              ? "amber"
              : "blue"
        }
        closeLabel={s.closeModal}
      >
        {activeSpec && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
              {activeTip}
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
              {activeDetails.map((item) => (
                <li
                  key={item}
                  className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-950/60"
                >
                  ✅ {item}
                </li>
              ))}
            </ul>
            {activeExample && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-slate-200">
                💡 {s.practicalExample}: {activeExample}
              </div>
            )}
          </div>
        )}
      </ArenaPopupModal>
    </>
  );
}

export function DuelRelated({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const s = PAGE_STRINGS[locale];
  const models = useLocalizedModels();
  const concepts = useLocalizedConcepts();
  const base = getDuelBySlug(slug);
  if (!base) return null;
  const isModels = base.kind === "models";
  const related = CURATED_DUELS.filter(
    (d) => d.kind === base.kind && d.slug !== base.slug
  )
    .slice(0, 6)
    .map((d) => localizeDuel(d, locale));

  const getShortName = (id: string) =>
    isModels
      ? models.find((m) => m.id === id)?.shortName ?? id
      : concepts.find((c) => c.id === id)?.shortName ?? id;

  return (
    <section className="camis-surface-card p-5 shadow-sm sm:p-6">
      <h2 className="font-display tier-foil-title text-base sm:text-lg">
        {s.relatedDuels}
      </h2>
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <Link
            key={item.slug}
            href={`/duelo/${item.slug}`}
            onClick={() => playTapSfx()}
            className="camis-subcard flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 transition-all hover:border-[#E11D48] hover:bg-rose-50/50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-rose-400"
          >
            <div className="flex min-w-0 items-center gap-2">
              {isModels ? (
                <ModelAvatar modelId={item.p1 as ModelId} size="sm" />
              ) : (
                <ConceptAvatar conceptId={item.p1 as ConceptId} size="sm" />
              )}
              <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                {getShortName(item.p1)}
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-[#FFA300] px-2 py-0.5 font-display text-[10px] font-black text-slate-950">
              VS
            </span>
            <div className="flex min-w-0 items-center justify-end gap-2">
              <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                {getShortName(item.p2)}
              </span>
              {isModels ? (
                <ModelAvatar modelId={item.p2 as ModelId} size="sm" flip />
              ) : (
                <ConceptAvatar conceptId={item.p2 as ConceptId} size="sm" />
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ConceptsHero() {
  const { locale } = useI18n();
  const { registerDeepRead } = useProgress();
  const [guideOpen, setGuideOpen] = useState(false);
  const s = PAGE_STRINGS[locale];
  const cs = CODEX_STRINGS[locale];

  return (
    <>
      <div className="camis-surface-card mb-3 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 shadow-sm sm:px-5">
        <h1 className="font-display tier-foil-title text-sm sm:text-lg">
          {s.conceptsHeroTitle}
        </h1>
        <button
          type="button"
          onClick={(e) => {
            playTapSfx();
            registerDeepRead("guide:concepts-intro", e.currentTarget);
            setGuideOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1.5 text-xs font-extrabold text-[#6129E0] transition-all hover:bg-purple-100 active:scale-95 dark:bg-purple-950/60 dark:text-purple-200 dark:hover:bg-purple-900/70"
        >
          <Info className="h-3.5 w-3.5" />
          <span>{s.openGuideBtn}</span>
        </button>
      </div>

      <ArenaPopupModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        title={s.conceptsHeroTitle}
        badge={cs.arenaBadgeConcepts}
        accentColor="purple"
        closeLabel={s.closeModal}
      >
        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {s.conceptsHeroDesc}
        </p>
      </ArenaPopupModal>
    </>
  );
}
