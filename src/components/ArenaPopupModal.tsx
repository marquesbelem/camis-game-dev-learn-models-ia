"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Crown, ExternalLink, FileText, X } from "lucide-react";
import { ANTIGRAVITY_SPECIAL_INFO } from "@/data/modelsData";
import { CuratedDuel } from "@/data/seoData";
import { useI18n } from "@/i18n/I18nProvider";
import { CODEX_STRINGS, fmt, type CodexStrings } from "@/i18n/codexStrings";
import { PAGE_STRINGS } from "@/i18n/seoPageStrings";
import { localizeNanoBanana, localizeThinkingInfo } from "@/i18n/localize";
import {
  AIModelSpec,
  ConceptMetricProfile,
  ConceptSpec,
  ModelMetricProfile,
} from "@/types/game";
import { ConceptAvatar, ModelAvatar } from "@/components/FighterAvatar";
import { playTapSfx } from "@/utils/soundEffects";

export type ModalAccent = "crimson" | "blue" | "amber" | "purple";

interface ArenaPopupModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  badge?: string;
  accentColor?: ModalAccent;
  closeLabel: string;
  children: React.ReactNode;
}

const ACCENT_RING: Record<ModalAccent, string> = {
  crimson: "border-[#E11D48]/60 dark:border-rose-500/60",
  blue: "border-[#00A1E0]/70 dark:border-sky-500/60",
  amber: "border-[#FFA300]/80 dark:border-amber-500/60",
  purple: "border-[#6129E0]/70 dark:border-purple-500/60",
};

const ACCENT_BADGE: Record<ModalAccent, string> = {
  crimson: "bg-rose-100 text-[#BE123C] dark:bg-rose-950/70 dark:text-rose-300",
  blue: "bg-sky-100 text-[#036994] dark:bg-sky-950/70 dark:text-sky-300",
  amber:
    "bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300",
  purple:
    "bg-purple-100 text-[#6129E0] dark:bg-purple-950/70 dark:text-purple-300",
};

export function ArenaPopupModal({
  open,
  onClose,
  title,
  badge,
  accentColor = "crimson",
  closeLabel,
  children,
}: ArenaPopupModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`camis-surface-card relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl! border-2 bg-white shadow-2xl dark:bg-slate-900 ${ACCENT_RING[accentColor]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="camis-aurora-strip" aria-hidden="true" />

        {/* Cabeçalho fixo do Modal */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-4 py-3.5 sm:px-6 dark:border-slate-800">
          <div className="min-w-0 space-y-1">
            {badge && (
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${ACCENT_BADGE[accentColor]}`}
              >
                {badge}
              </span>
            )}
            <h2 className="font-display tier-foil-title text-base sm:text-lg">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onClose();
            }}
            aria-label={closeLabel}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 transition-colors hover:bg-rose-100 hover:text-[#BE123C] active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <X className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{closeLabel}</span>
          </button>
        </div>

        {/* Corpo rolável */}
        <div className="overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

const MODEL_STAT_ROWS: Array<{
  key: keyof ModelMetricProfile;
  labelKey: keyof CodexStrings;
}> = [
  { key: "velocidade", labelKey: "statSpeed" },
  { key: "raciocinio", labelKey: "statReasoning" },
  { key: "economiaCusto", labelKey: "statEconomyCost" },
  { key: "multimodalidade", labelKey: "statMultimodal" },
  { key: "janelaContexto", labelKey: "statContext" },
];

const CONCEPT_STAT_ROWS: Array<{
  key: keyof ConceptMetricProfile;
  labelKey: keyof CodexStrings;
}> = [
  { key: "velocidade", labelKey: "statSpeed" },
  { key: "economia", labelKey: "statEconomy" },
  { key: "criacao", labelKey: "statCreation" },
  { key: "dadosPrivados", labelKey: "statPrivateData" },
  { key: "autonomia", labelKey: "statAutonomy" },
];

export function ModelSpecModalContent({
  model,
  effectiveMetrics,
}: {
  model: AIModelSpec;
  effectiveMetrics?: ModelMetricProfile;
}) {
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];
  const metrics = effectiveMetrics ?? model.metrics;
  const envLabel =
    model.environment === "antigravity"
      ? s.envAntigravity
      : model.environment === "both"
        ? s.envBoth
        : s.envApi;

  return (
    <div className="space-y-4">
      {/* Cabeçalho do lutador */}
      <div className="camis-subcard flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950/60">
        <ModelAvatar modelId={model.id} size="xl" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {model.family} • {envLabel}
            </span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {s.modalCost}: {model.costLabel}
            </span>
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold text-[#036994] dark:bg-sky-950/60 dark:text-sky-300">
              {s.modalContext}: {model.contextWindowLabel}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-100">
            {model.tagline}
          </p>
          {model.thinkingLevels && (
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {s.modalThinking}: {model.thinkingLevels} • {s.modalSpeed}:{" "}
              {model.speedLabel}
            </p>
          )}
        </div>
      </div>

      {/* Visão geral */}
      <div className="camis-subcard rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {s.modalSummary}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {model.summary}
        </p>
      </div>

      {/* Barras de atributos */}
      <div className="camis-subcard rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
        <p className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {s.modalStats}
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MODEL_STAT_ROWS.map((row) => {
            const val = metrics[row.key];
            return (
              <div key={row.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700 dark:text-slate-200">
                    {s[row.labelKey] as string}
                  </span>
                  <span className="tabular-nums text-[#E11D48] dark:text-rose-300">
                    {val}/5
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="xp-bar-fill h-full rounded-full"
                    style={{ width: `${(val / 5) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quando usar vs Quando evitar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="camis-subcard rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
            {s.modalBestFor}
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {model.melhorPara.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {model.useTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200"
              >
                ✅ {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="camis-subcard rounded-2xl border border-rose-200/80 bg-rose-50/50 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
          <p className="text-xs font-extrabold text-rose-800 dark:text-rose-300">
            {s.modalAvoidWhen}
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {model.evitarQuando.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {model.avoidTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-900/50 dark:text-rose-200"
              >
                🚫 {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Exemplo prático */}
      <div className="camis-subcard rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
        <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
          {s.modalDevExample}
        </p>
        <p className="mt-1 text-xs leading-relaxed font-semibold text-slate-700 sm:text-sm dark:text-slate-200">
          {model.exemploRealDev}
        </p>
      </div>
    </div>
  );
}

export function ConceptSpecModalContent({
  concept,
}: {
  concept: ConceptSpec;
}) {
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];

  return (
    <div className="space-y-4">
      {/* Cabeçalho */}
      <div className="camis-subcard flex flex-col gap-3 rounded-2xl border border-purple-200/80 bg-purple-50/50 p-3.5 sm:flex-row sm:items-center dark:border-purple-900/50 dark:bg-purple-950/25">
        <ConceptAvatar conceptId={concept.id} size="xl" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#6129E0] dark:bg-purple-900/60 dark:text-purple-300">
              {concept.shortTag}
            </span>
            <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {concept.roleLabel}
            </span>
          </div>
          <p className="text-xs leading-relaxed font-bold text-slate-800 sm:text-sm dark:text-slate-100">
            {concept.oneLiner}
          </p>
        </div>
      </div>

      {/* Barras de atributos */}
      <div className="camis-subcard rounded-2xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
        <p className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {s.modalStats}
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CONCEPT_STAT_ROWS.map((row) => {
            const val = concept.metrics[row.key];
            return (
              <div key={row.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700 dark:text-slate-200">
                    {s[row.labelKey] as string}
                  </span>
                  <span className="tabular-nums text-[#6129E0] dark:text-purple-300">
                    {val}/5
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="xp-bar-fill h-full rounded-full"
                    style={{ width: `${(val / 5) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tags de uso / evitar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="camis-subcard rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
            {s.modalBestFor}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {concept.useTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200"
              >
                ✅ {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="camis-subcard rounded-2xl border border-rose-200/80 bg-rose-50/50 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
          <p className="text-xs font-extrabold text-rose-800 dark:text-rose-300">
            {s.modalAvoidWhen}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {concept.avoidTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-900/50 dark:text-rose-200"
              >
                🚫 {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Exemplo prático */}
      <div className="camis-subcard rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
        <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
          {s.modalDevExample}
        </p>
        <p className="mt-1 text-xs leading-relaxed font-semibold text-slate-700 sm:text-sm dark:text-slate-200">
          {concept.miniExample}
        </p>
      </div>
    </div>
  );
}

export function DuelVerdictModalContent({
  duel,
  p1,
  p2,
  showFullPageLink = false,
  onNavigate,
}: {
  duel: CuratedDuel;
  p1: AIModelSpec | ConceptSpec;
  p2: AIModelSpec | ConceptSpec;
  showFullPageLink?: boolean;
  onNavigate?: () => void;
}) {
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];
  const ps = PAGE_STRINGS[locale];
  const isModels = duel.kind === "models";

  const isNormalOrder = duel.p1 === p1.id;
  const p1Tip = isNormalOrder ? duel.whenChooseP1 : duel.whenChooseP2;
  const p2Tip = isNormalOrder ? duel.whenChooseP2 : duel.whenChooseP1;

  const p1Example =
    "exemploRealDev" in p1 ? p1.exemploRealDev : p1.miniExample;
  const p2Example =
    "exemploRealDev" in p2 ? p2.exemploRealDev : p2.miniExample;

  return (
    <div className="space-y-4">
      {/* Frente a frente compacto */}
      <div className="flex items-center justify-center gap-4 rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
        <div className="flex items-center gap-2">
          {isModels ? (
            <ModelAvatar modelId={(p1 as AIModelSpec).id} size="md" />
          ) : (
            <ConceptAvatar conceptId={(p1 as ConceptSpec).id} size="md" />
          )}
          <span className="font-display text-xs sm:text-sm">{p1.shortName}</span>
        </div>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFA300] font-display text-[11px] font-black text-slate-950 shadow-sm">
          VS
        </span>

        <div className="flex items-center gap-2">
          <span className="font-display text-xs sm:text-sm">{p2.shortName}</span>
          {isModels ? (
            <ModelAvatar modelId={(p2 as AIModelSpec).id} size="md" flip />
          ) : (
            <ConceptAvatar conceptId={(p2 as ConceptSpec).id} size="md" />
          )}
        </div>
      </div>

      {/* Veredito principal */}
      <div className="camis-subcard rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#BE123C] dark:text-rose-300">
          {s.quickVerdict}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {duel.verdictSummary}
        </p>
      </div>

      {/* Quando escolher P1 vs P2 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="camis-subcard rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
          <p
            className={`text-xs font-extrabold ${
              isModels
                ? "text-[#0082B8] dark:text-sky-300"
                : "text-[#6129E0] dark:text-purple-300"
            }`}
          >
            {isModels ? "🟦" : "🟣"} {ps.whenChoose} {p1.shortName}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {p1Tip}
          </p>
          <p className="mt-2 rounded-xl bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            💡 {p1Example}
          </p>
        </div>

        <div className="camis-subcard rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
          <p
            className={`text-xs font-extrabold ${
              isModels
                ? "text-amber-700 dark:text-amber-300"
                : "text-[#0082B8] dark:text-sky-300"
            }`}
          >
            {isModels ? "🟧" : "🟦"} {ps.whenChoose} {p2.shortName}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {p2Tip}
          </p>
          <p className="mt-2 rounded-xl bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            💡 {p2Example}
          </p>
        </div>
      </div>

      {showFullPageLink && (
        <div className="flex justify-end pt-1">
          <Link
            href={`/duelo/${duel.slug}`}
            onClick={() => {
              playTapSfx();
              onNavigate?.();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-4 py-2 text-xs font-extrabold text-white transition-all hover:bg-[#BE123C] active:scale-95"
          >
            <span>{s.viewFullAnalysis}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function ThinkingInfoModalContent({
  activeIdx,
  onSelectIdx,
}: {
  activeIdx: number;
  onSelectIdx?: (idx: number) => void;
}) {
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];
  const nanoBanana = localizeNanoBanana(locale);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {ANTIGRAVITY_SPECIAL_INFO.thinkingLevels.map((lvl, idx) => {
          const info = localizeThinkingInfo(lvl, locale);
          const isActive = idx === activeIdx;
          return (
            <button
              key={info.level}
              type="button"
              onClick={() => {
                playTapSfx();
                onSelectIdx?.(idx);
              }}
              className={`camis-subcard rounded-2xl border-2 p-3.5 text-left transition-all active:scale-98 ${
                isActive
                  ? "border-[#E11D48] bg-rose-50/70 dark:border-rose-500 dark:bg-rose-950/30"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm text-slate-900 dark:text-white">
                  {info.level}
                </span>
                {isActive && (
                  <span className="rounded-full bg-[#E11D48] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    {s.active.replace("{level}", info.level)}
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {info.usage}
              </p>

              <div className="mt-2.5 space-y-1 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500">{s.speedLabel}</span>
                  <span className="font-bold text-[#00A1E0]">
                    {"▮".repeat(info.speed)}
                    {"▯".repeat(5 - info.speed)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500">{s.depthLabel}</span>
                  <span className="font-bold text-[#6129E0] dark:text-purple-400">
                    {"▮".repeat(info.depth)}
                    {"▯".repeat(5 - info.depth)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500">{s.quotaLabel}</span>
                  <span className="font-bold text-[#FFA300]">
                    {"▮".repeat(info.quota)}
                    {"▯".repeat(5 - info.quota)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Card Nano Banana 2 */}
      <div className="camis-subcard rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/30">
        <p className="text-xs font-extrabold text-[#0082B8] dark:text-sky-300">
          🎨 {nanoBanana.name}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
          {nanoBanana.description}
        </p>
      </div>
    </div>
  );
}

export function RoundBreakdownModalContent({
  mode,
  statLabel,
  statDescription,
  p1,
  p2,
  v1,
  v2,
  d1 = 0,
  d2 = 0,
  onOpenP1,
  onOpenP2,
}: {
  mode: "models" | "concepts";
  statKey: string;
  statLabel: string;
  statDescription: string;
  p1: AIModelSpec | ConceptSpec;
  p2: AIModelSpec | ConceptSpec;
  v1: number;
  v2: number;
  d1?: number;
  d2?: number;
  onOpenP1: () => void;
  onOpenP2: () => void;
}) {
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];
  const isModels = mode === "models";
  const w1 = v1 > v2;
  const w2 = v2 > v1;
  const winnerName = w1 ? p1.shortName : w2 ? p2.shortName : null;

  const p1Sub = isModels
    ? `${(p1 as AIModelSpec).costLabel} • ${(p1 as AIModelSpec).contextWindowLabel}`
    : (p1 as ConceptSpec).shortTag;
  const p2Sub = isModels
    ? `${(p2 as AIModelSpec).costLabel} • ${(p2 as AIModelSpec).contextWindowLabel}`
    : (p2 as ConceptSpec).shortTag;

  return (
    <div className="space-y-4">
      {/* Banner do Vencedor do Round */}
      <div
        className={`camis-subcard flex items-center justify-between gap-2 rounded-2xl border p-3.5 ${
          winnerName
            ? "border-amber-300 bg-amber-50/70 dark:border-amber-700/60 dark:bg-amber-950/25"
            : "border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/50"
        }`}
      >
        <div className="flex items-center gap-2">
          {winnerName && <Crown className="h-4 w-4 shrink-0 text-[#FFA300]" />}
          <span className="text-xs font-extrabold text-slate-800 sm:text-sm dark:text-slate-100">
            {winnerName
              ? fmt(s.roundWinner, { name: winnerName })
              : s.roundTie}
          </span>
        </div>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
          {statLabel}
        </span>
      </div>

      {/* Explicação prática do atributo */}
      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
        {statDescription}
      </p>

      {/* Comparativo P1 vs P2 lado a lado */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3.5 ${
            w1
              ? isModels
                ? "border-[#00A1E0] bg-[#F0FAFE]/60 dark:bg-[#00A1E0]/10"
                : "border-[#6129E0] bg-purple-50/60 dark:bg-[#6129E0]/15"
              : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/40"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isModels ? (
                  <ModelAvatar modelId={(p1 as AIModelSpec).id} size="sm" />
                ) : (
                  <ConceptAvatar conceptId={(p1 as ConceptSpec).id} size="sm" />
                )}
                <div>
                  <p className="font-display text-xs text-slate-900 dark:text-white">
                    {p1.shortName}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {p1Sub}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {d1 !== 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      d1 > 0
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                    }`}
                  >
                    {d1 > 0 ? `+${d1}` : d1}
                  </span>
                )}
                <span className="font-display text-sm text-slate-900 dark:text-white">
                  {v1}/5
                </span>
              </div>
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(v1 / 5) * 100}%`,
                  backgroundColor: isModels ? "#00A1E0" : "#6129E0",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onOpenP1();
            }}
            className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-200"
          >
            <FileText className="h-3 w-3" />
            <span>{s.openFighterCard}</span>
          </button>
        </div>

        <div
          className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3.5 ${
            w2
              ? isModels
                ? "border-[#FFA300] bg-amber-50/60 dark:bg-[#FFA300]/10"
                : "border-[#00A1E0] bg-[#F0FAFE]/60 dark:bg-[#00A1E0]/10"
              : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/40"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {isModels ? (
                  <ModelAvatar modelId={(p2 as AIModelSpec).id} size="sm" flip />
                ) : (
                  <ConceptAvatar conceptId={(p2 as ConceptSpec).id} size="sm" />
                )}
                <div>
                  <p className="font-display text-xs text-slate-900 dark:text-white">
                    {p2.shortName}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {p2Sub}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {d2 !== 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      d2 > 0
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                    }`}
                  >
                    {d2 > 0 ? `+${d2}` : d2}
                  </span>
                )}
                <span className="font-display text-sm text-slate-900 dark:text-white">
                  {v2}/5
                </span>
              </div>
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(v2 / 5) * 100}%`,
                  backgroundColor: isModels ? "#FFA300" : "#00A1E0",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playTapSfx();
              onOpenP2();
            }}
            className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-200"
          >
            <FileText className="h-3 w-3" />
            <span>{s.openFighterCard}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
