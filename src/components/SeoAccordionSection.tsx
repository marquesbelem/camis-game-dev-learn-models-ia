"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import {
  ArenaPopupModal,
  ConceptSpecModalContent,
  ModelSpecModalContent,
} from "@/components/ArenaPopupModal";
import { ConceptAvatar, ModelAvatar } from "@/components/FighterAvatar";
import { CURATED_DUELS } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { SEO_STRINGS } from "@/i18n/seoStrings";
import { useLocalizedConcepts, useLocalizedModels } from "@/i18n/useLocalized";
import { AIModelSpec, ConceptId, ConceptSpec, ModelId } from "@/types/game";
import { playTapSfx } from "@/utils/soundEffects";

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
  const { registerDeepRead } = useProgress();
  const s = SEO_STRINGS[locale];
  const models = useLocalizedModels();
  const [selectedModel, setSelectedModel] = useState<AIModelSpec | null>(null);

  const modelDuels = CURATED_DUELS.filter((d) => d.kind === "models").map((d) =>
    localizeDuel(d, locale)
  );

  const getShortName = (id: string) =>
    models.find((m) => m.id === id)?.shortName ?? id;

  return (
    <div className="mt-6 space-y-5">
      {/* Mini Cards de Luta Visuais */}
      <section className="camis-surface-card p-5 shadow-sm sm:p-6">
        <h2 className="font-display tier-foil-title text-base sm:text-lg">
          {s.modelsDuelsTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {modelDuels.map((duel) => (
            <Link
              key={duel.slug}
              href={`/duelo/${duel.slug}`}
              onClick={() => playTapSfx()}
              className="camis-subcard flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 transition-all hover:border-[#E11D48] hover:bg-rose-50/50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-rose-400"
            >
              <div className="flex min-w-0 items-center gap-2">
                <ModelAvatar modelId={duel.p1 as ModelId} size="sm" />
                <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {getShortName(duel.p1)}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#FFA300] px-2 py-0.5 font-display text-[10px] font-black text-slate-950">
                VS
              </span>
              <div className="flex min-w-0 items-center justify-end gap-2">
                <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {getShortName(duel.p2)}
                </span>
                <ModelAvatar modelId={duel.p2 as ModelId} size="sm" flip />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Catálogo dos 11 Modelos em Cards Clicáveis (Popup) */}
      <section className="camis-surface-card p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display tier-foil-title text-base sm:text-lg">
              {s.catalogTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {s.tapCardHint}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {models.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={(e) => {
                playTapSfx();
                registerDeepRead(`catalog:${model.id}`, e.currentTarget);
                setSelectedModel(model);
              }}
              className="camis-subcard group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-left transition-all hover:border-[#E11D48] hover:bg-white active:scale-95 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-rose-400 dark:hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-1.5">
                <ModelAvatar modelId={model.id} size="sm" />
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#BE123C] ring-1 ring-slate-200 dark:bg-slate-900 dark:text-rose-300 dark:ring-slate-700">
                  {model.contextWindowLabel}
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-display tier-foil-title truncate text-xs sm:text-sm">
                  {model.shortName}
                </h3>
                <p className="mt-0.5 truncate text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  {model.costLabel}
                </p>
              </div>
              <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-extrabold text-[#BE123C] group-hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300">
                <FileText className="h-2.5 w-2.5" />
                {s.openCardCta}
              </span>
            </button>
          ))}
        </div>
      </section>

      <ArenaPopupModal
        open={Boolean(selectedModel)}
        onClose={() => setSelectedModel(null)}
        title={selectedModel?.name ?? ""}
        badge={selectedModel?.tierLabel}
        accentColor={selectedModel?.family === "claude" ? "amber" : "blue"}
        closeLabel={s.closeModal}
      >
        {selectedModel && <ModelSpecModalContent model={selectedModel} />}
      </ArenaPopupModal>
    </div>
  );
}

export function ConceptsSeoCatalog() {
  const { locale } = useI18n();
  const { registerDeepRead } = useProgress();
  const s = SEO_STRINGS[locale];
  const concepts = useLocalizedConcepts();
  const [selectedConcept, setSelectedConcept] = useState<ConceptSpec | null>(
    null
  );

  const conceptDuels = CURATED_DUELS.filter((d) => d.kind === "concepts").map(
    (d) => localizeDuel(d, locale)
  );

  const getShortName = (id: string) =>
    concepts.find((c) => c.id === id)?.shortName ?? id;

  return (
    <div className="mt-6 space-y-5">
      {/* Mini Cards de Luta Visuais (Conceitos) */}
      <section className="camis-surface-card p-5 shadow-sm sm:p-6">
        <h2 className="font-display tier-foil-title text-base sm:text-lg">
          {s.conceptsDuelsTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {conceptDuels.map((duel) => (
            <Link
              key={duel.slug}
              href={`/duelo/${duel.slug}`}
              onClick={() => playTapSfx()}
              className="camis-subcard flex items-center justify-between gap-2 rounded-2xl border border-purple-200/80 bg-purple-50/40 px-3 py-2.5 transition-all hover:border-[#6129E0] hover:bg-purple-50 active:scale-[0.98] dark:border-purple-900/50 dark:bg-purple-950/20 dark:hover:border-purple-400"
            >
              <div className="flex min-w-0 items-center gap-2">
                <ConceptAvatar conceptId={duel.p1 as ConceptId} size="sm" />
                <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {getShortName(duel.p1)}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-[#FFA300] px-2 py-0.5 font-display text-[10px] font-black text-slate-950">
                VS
              </span>
              <div className="flex min-w-0 items-center justify-end gap-2">
                <span className="truncate text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {getShortName(duel.p2)}
                </span>
                <ConceptAvatar conceptId={duel.p2 as ConceptId} size="sm" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Guia dos 5 Conceitos em Cards Clicáveis (Popup) */}
      <section className="camis-surface-card p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="font-display tier-foil-title text-base sm:text-lg">
            {s.conceptsGuideTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {s.tapCardHint}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {concepts.map((concept) => (
            <button
              key={concept.id}
              type="button"
              onClick={(e) => {
                playTapSfx();
                registerDeepRead(`catalog:${concept.id}`, e.currentTarget);
                setSelectedConcept(concept);
              }}
              className="camis-subcard group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-left transition-all hover:border-[#6129E0] hover:bg-white active:scale-95 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-purple-400 dark:hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-1.5">
                <ConceptAvatar conceptId={concept.id} size="sm" />
              </div>
              <div className="mt-2.5">
                <h3 className="font-display tier-foil-title truncate text-xs sm:text-sm">
                  {concept.shortName}
                </h3>
                <p className="mt-0.5 truncate text-[10px] font-bold text-[#6129E0] dark:text-purple-300">
                  {concept.shortTag}
                </p>
              </div>
              <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-purple-50 px-2 py-0.5 text-[10px] font-extrabold text-[#6129E0] group-hover:bg-purple-100 dark:bg-purple-950/60 dark:text-purple-300">
                <FileText className="h-2.5 w-2.5" />
                {s.openCardCta}
              </span>
            </button>
          ))}
        </div>
      </section>

      <ArenaPopupModal
        open={Boolean(selectedConcept)}
        onClose={() => setSelectedConcept(null)}
        title={selectedConcept?.name ?? ""}
        badge={selectedConcept?.shortTag}
        accentColor="purple"
        closeLabel={s.closeModal}
      >
        {selectedConcept && (
          <ConceptSpecModalContent concept={selectedConcept} />
        )}
      </ArenaPopupModal>
    </div>
  );
}

export function SimulatorSeoGuide() {
  const { locale } = useI18n();
  const { registerDeepRead } = useProgress();
  const s = SEO_STRINGS[locale];
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const featuredDuels = CURATED_DUELS.slice(0, 6).map((d) =>
    localizeDuel(d, locale)
  );

  return (
    <div className="mt-6 space-y-5">
      <section className="camis-surface-card p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="font-display tier-foil-title text-base sm:text-lg">
            {s.criteriaTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {s.tapCardHint}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {s.criteriaCardTitles.map((cardTitle, idx) => (
            <button
              key={cardTitle}
              type="button"
              onClick={(e) => {
                playTapSfx();
                registerDeepRead(`criteria:${idx}`, e.currentTarget);
                setActiveIdx(idx);
              }}
              className="camis-subcard group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-left transition-all hover:border-[#E11D48] hover:bg-white active:scale-[0.98] dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-rose-400 dark:hover:bg-slate-900"
            >
              <h3 className="font-display tier-foil-title text-xs sm:text-sm">
                {cardTitle}
              </h3>
              <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-extrabold text-[#BE123C] group-hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300">
                <FileText className="h-3 w-3" />
                {s.openCardCta}
              </span>
            </button>
          ))}
        </div>
      </section>

      <ArenaPopupModal
        open={activeIdx !== null}
        onClose={() => setActiveIdx(null)}
        title={activeIdx !== null ? s.criteriaCardTitles[activeIdx] : ""}
        badge={s.criteriaTitle}
        accentColor="crimson"
        closeLabel={s.closeModal}
      >
        {activeIdx !== null && (
          <div className="space-y-4">
            <p className="rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-slate-950/60 dark:text-slate-200">
              {renderBold(s.criteriaRules[activeIdx] ?? "")}
            </p>
            <div className="flex flex-wrap gap-2">
              {featuredDuels.map((duel) => (
                <Link
                  key={duel.slug}
                  href={`/duelo/${duel.slug}`}
                  onClick={() => {
                    playTapSfx();
                    setActiveIdx(null);
                  }}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 transition-colors hover:border-[#E11D48] hover:text-[#BE123C] dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200"
                >
                  {duel.seoTitle.replace(/ — .+$/, "")}
                </Link>
              ))}
            </div>
          </div>
        )}
      </ArenaPopupModal>
    </div>
  );
}
