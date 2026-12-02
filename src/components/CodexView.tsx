"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Crown, ExternalLink, Share2, X } from "lucide-react";
import {
  AI_MODELS,
  ANTIGRAVITY_SPECIAL_INFO,
  getModelById,
  resolveModelWithThinking,
} from "@/data/modelsData";
import { AI_CONCEPTS, getConceptById } from "@/data/conceptsData";
import { findCuratedDuelByPair } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";
import {
  ConceptId,
  ConceptMetricProfile,
  ModelFamily,
  ModelId,
  ModelMetricProfile,
  ThinkingLevel,
} from "@/types/game";
import {
  ConceptAvatar,
  ModelAvatar,
  VictoryCrown,
} from "@/components/FighterAvatar";
import { playTapSfx } from "@/utils/soundEffects";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { CODEX_STRINGS, fmt, type CodexStrings } from "@/i18n/codexStrings";
import {
  localizeNanoBanana,
  localizeThinkingInfo,
} from "@/i18n/localize";
import { useLocalizedConcepts, useLocalizedModels } from "@/i18n/useLocalized";

interface CodexViewProps {
  mode: "models" | "concepts";
  initialModelPair?: { p1: ModelId; p2: ModelId };
  initialConceptPair?: { p1: ConceptId; p2: ConceptId };
}

const ARENA_STORAGE_KEY = "camis-ai-arena-duels-v1";

const MODEL_PRESETS: Array<{
  id: string;
  p1: ModelId;
  p2: ModelId;
}> = [
    {
      id: "daily",
      p1: "claude-sonnet",
      p2: "gemini-flash",
    },
    {
      id: "slides-reports",
      p1: "claude-sonnet",
      p2: "gemini-pro",
    },
    {
      id: "antigravity",
      p1: "gemini-4-hydrogen",
      p2: "gemini-4-neon",
    },
    {
      id: "heavy",
      p1: "claude-opus",
      p2: "gemini-4-carbon",
    },
    {
      id: "orch",
      p1: "antigravity-orchestrator",
      p2: "claude-opus",
    },
    {
      id: "scale",
      p1: "claude-haiku",
      p2: "gemini-flash-lite",
    },
  ];

const CONCEPT_PRESETS: Array<{
  id: string;
  p1: ConceptId;
  p2: ConceptId;
}> = [
    {
      id: "ml-llm",
      p1: "machine-learning",
      p2: "gen-ai-llms",
    },
    {
      id: "llm-rag",
      p1: "gen-ai-llms",
      p2: "rag",
    },
    {
      id: "llm-agent",
      p1: "gen-ai-llms",
      p2: "ai-agents",
    },
    {
      id: "pln-rag",
      p1: "pln",
      p2: "rag",
    },
    {
      id: "rag-agent",
      p1: "rag",
      p2: "ai-agents",
    },
  ];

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

export function CodexView({
  mode,
  initialModelPair,
  initialConceptPair,
}: CodexViewProps) {
  const pathname = usePathname();
  const { locale } = useI18n();
  const s = CODEX_STRINGS[locale];
  const locModels = useLocalizedModels();
  const locConcepts = useLocalizedConcepts();
  const [copiedShare, setCopiedShare] = useState(false);
  const { registerDuel } = useProgress();

  // Estado Modelos VS
  const [p1ModelId, setP1ModelId] = useState<ModelId>(
    initialModelPair?.p1 ?? "claude-sonnet"
  );
  const [p2ModelId, setP2ModelId] = useState<ModelId>(
    initialModelPair?.p2 ?? "gemini-4-neon"
  );
  const [openModelPicker, setOpenModelPicker] = useState<"p1" | "p2" | null>(null);
  const [rosterFilter, setRosterFilter] = useState<
    "all" | "antigravity" | ModelFamily
  >("all");
  const [activeThinkingIdx, setActiveThinkingIdx] = useState<number>(1);

  // Estado Conceitos VS
  const [p1ConceptId, setP1ConceptId] = useState<ConceptId>(
    initialConceptPair?.p1 ?? "gen-ai-llms"
  );
  const [p2ConceptId, setP2ConceptId] = useState<ConceptId>(
    initialConceptPair?.p2 ?? "rag"
  );
  const [openConceptPicker, setOpenConceptPicker] = useState<"p1" | "p2" | null>(
    null
  );

  // Carrega query params (?p1=...&p2=...) ou últimas comparações salvas localmente
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qP1 = params.get("p1");
      const qP2 = params.get("p2");

      let loadedFromQuery = false;
      if (mode === "models" && !initialModelPair && qP1 && qP2) {
        if (getModelById(qP1) && getModelById(qP2)) {
          setP1ModelId(qP1 as ModelId);
          setP2ModelId(qP2 as ModelId);
          loadedFromQuery = true;
        }
      } else if (mode === "concepts" && !initialConceptPair && qP1 && qP2) {
        if (getConceptById(qP1) && getConceptById(qP2)) {
          setP1ConceptId(qP1 as ConceptId);
          setP2ConceptId(qP2 as ConceptId);
          loadedFromQuery = true;
        }
      }

      const raw = window.localStorage.getItem(ARENA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          p1ModelId?: ModelId;
          p2ModelId?: ModelId;
          p1ConceptId?: ConceptId;
          p2ConceptId?: ConceptId;
          activeThinkingIdx?: number;
        };
        if (!initialModelPair && !loadedFromQuery) {
          if (parsed.p1ModelId && getModelById(parsed.p1ModelId)) {
            setP1ModelId(parsed.p1ModelId);
          }
          if (parsed.p2ModelId && getModelById(parsed.p2ModelId)) {
            setP2ModelId(parsed.p2ModelId);
          }
        }
        if (!initialConceptPair && !loadedFromQuery) {
          if (parsed.p1ConceptId && getConceptById(parsed.p1ConceptId)) {
            setP1ConceptId(parsed.p1ConceptId);
          }
          if (parsed.p2ConceptId && getConceptById(parsed.p2ConceptId)) {
            setP2ConceptId(parsed.p2ConceptId);
          }
        }
        if (
          typeof parsed.activeThinkingIdx === "number" &&
          parsed.activeThinkingIdx >= 0 &&
          parsed.activeThinkingIdx < ANTIGRAVITY_SPECIAL_INFO.thinkingLevels.length
        ) {
          setActiveThinkingIdx(parsed.activeThinkingIdx);
        }
      }
    } catch {
      // Ignora erro de storage
    }
  }, [mode, initialModelPair, initialConceptPair]);

  useEffect(() => {
    if (initialModelPair || initialConceptPair) return;
    try {
      window.localStorage.setItem(
        ARENA_STORAGE_KEY,
        JSON.stringify({
          p1ModelId,
          p2ModelId,
          p1ConceptId,
          p2ConceptId,
          activeThinkingIdx,
        })
      );
    } catch {
      // Ignora erro de storage
    }
  }, [
    p1ModelId,
    p2ModelId,
    p1ConceptId,
    p2ConceptId,
    activeThinkingIdx,
    initialModelPair,
    initialConceptPair,
  ]);

  useEffect(() => {
    if (!openModelPicker && !openConceptPicker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenModelPicker(null);
        setOpenConceptPicker(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openModelPicker, openConceptPicker]);

  // Gamificação: XP por explorar um duelo inédito (apenas após interação)
  const duelInteracted = useRef(false);
  useEffect(() => {
    const onFirstInteraction = () => {
      duelInteracted.current = true;
    };
    window.addEventListener("pointerdown", onFirstInteraction, { once: true });
    return () => window.removeEventListener("pointerdown", onFirstInteraction);
  }, []);

  const duelKey =
    mode === "models"
      ? `models:${[p1ModelId, p2ModelId].sort().join("|")}`
      : `concepts:${[p1ConceptId, p2ConceptId].sort().join("|")}`;
  useEffect(() => {
    if (!duelInteracted.current) return;
    registerDuel(duelKey);
  }, [duelKey, registerDuel]);
  const m1 =
    locModels.find((m) => m.id === p1ModelId) ?? locModels[0];
  const m2 =
    locModels.find((m) => m.id === p2ModelId) ?? locModels[1];

  const c1 =
    locConcepts.find((c) => c.id === p1ConceptId) ?? locConcepts[2];
  const c2 =
    locConcepts.find((c) => c.id === p2ConceptId) ?? locConcepts[3];

  const m1CanAdjust = Boolean(m1.supportedThinkingLevels?.length);
  const m2CanAdjust = Boolean(m2.supportedThinkingLevels?.length);
  const hasAdjustableModel = m1CanAdjust || m2CanAdjust;
  const anySupportsExtra = Boolean(
    m1.supportedThinkingLevels?.includes("Extra") ||
    m2.supportedThinkingLevels?.includes("Extra")
  );
  const isExtraLockedForPair = hasAdjustableModel && !anySupportsExtra;
  const effectiveThinkingIdx =
    isExtraLockedForPair && activeThinkingIdx === 3 ? 2 : activeThinkingIdx;

  const thinkingSample = localizeThinkingInfo(
    ANTIGRAVITY_SPECIAL_INFO.thinkingLevels[effectiveThinkingIdx] ??
    ANTIGRAVITY_SPECIAL_INFO.thinkingLevels[1],
    locale
  );
  const nanoBanana = localizeNanoBanana(locale);
  const selectedThinkingLevel: ThinkingLevel = thinkingSample.level;

  const m1Resolved = useMemo(
    () => resolveModelWithThinking(m1, selectedThinkingLevel),
    [m1, selectedThinkingLevel]
  );
  const m2Resolved = useMemo(
    () => resolveModelWithThinking(m2, selectedThinkingLevel),
    [m2, selectedThinkingLevel]
  );

  const filteredRoster = useMemo(() => {
    if (rosterFilter === "all") return locModels;
    if (rosterFilter === "antigravity") {
      return locModels.filter(
        (m) => m.environment === "antigravity" || m.environment === "both"
      );
    }
    return locModels.filter((m) => m.family === rosterFilter);
  }, [rosterFilter, locModels]);

  const modelWins = useMemo(() => {
    let p1Wins = 0;
    let p2Wins = 0;
    for (const row of MODEL_STAT_ROWS) {
      if (m1Resolved.metrics[row.key] > m2Resolved.metrics[row.key]) p1Wins++;
      else if (m2Resolved.metrics[row.key] > m1Resolved.metrics[row.key]) p2Wins++;
    }
    return { p1Wins, p2Wins };
  }, [m1Resolved, m2Resolved]);

  const conceptWins = useMemo(() => {
    let p1Wins = 0;
    let p2Wins = 0;
    for (const row of CONCEPT_STAT_ROWS) {
      if (c1.metrics[row.key] > c2.metrics[row.key]) p1Wins++;
      else if (c2.metrics[row.key] > c1.metrics[row.key]) p2Wins++;
    }
    return { p1Wins, p2Wins };
  }, [c1, c2]);

  const currentP1 = mode === "models" ? m1.id : c1.id;
  const currentP2 = mode === "models" ? m2.id : c2.id;
  const matchedCuratedDuel = useMemo(() => {
    const duel = findCuratedDuelByPair(mode, currentP1, currentP2);
    return duel ? localizeDuel(duel, locale) : duel;
  }, [mode, currentP1, currentP2, locale]);

  const sharePath = matchedCuratedDuel
    ? `/duelo/${matchedCuratedDuel.slug}`
    : `${mode === "models" ? "/" : "/conceitos"}?p1=${currentP1}&p2=${currentP2}`;

  const showAnalysisLink =
    Boolean(matchedCuratedDuel) &&
    pathname !== `/duelo/${matchedCuratedDuel?.slug}`;

  const handleShareDuel = async () => {
    playTapSfx();
    const absoluteUrl = `${window.location.origin}${sharePath}`;
    const title =
      mode === "models"
        ? `${m1.shortName} vs ${m2.shortName} — ${s.shareTitleSuffix}`
        : `${c1.shortName} vs ${c2.shortName} — ${s.shareTitleSuffix}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: absoluteUrl });
        return;
      } catch {
        // Fallback para copiar no clipboard se o usuário cancelar ou não suportar
      }
    }

    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      setCopiedShare(false);
    }
  };

  const renderShareBar = () => (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <span className="font-bold text-slate-600 dark:text-slate-300">
        ⚔️{" "}
        {mode === "models"
          ? `${m1.shortName} vs ${m2.shortName}`
          : `${c1.shortName} vs ${c2.shortName}`}
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {showAnalysisLink && matchedCuratedDuel && (
          <Link
            href={`/duelo/${matchedCuratedDuel.slug}`}
            onClick={() => playTapSfx()}
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#0082B8] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>{s.viewFullAnalysis}</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        )}
        <button
          type="button"
          onClick={handleShareDuel}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#00A1E0]/15 px-3 py-1 text-[11px] font-extrabold text-[#0082B8] transition-all hover:bg-[#00A1E0]/25 active:scale-95 dark:bg-[#00A1E0]/20 dark:text-sky-300"
        >
          {copiedShare ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{s.linkCopied}</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>{s.shareDuel}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  const renderQuickVerdict = () => {
    if (!showAnalysisLink || !matchedCuratedDuel) return null;

    const isNormalOrder = matchedCuratedDuel.p1 === currentP1;
    const p1Name = mode === "models" ? m1.shortName : c1.shortName;
    const p2Name = mode === "models" ? m2.shortName : c2.shortName;
    const p1Tip = isNormalOrder
      ? matchedCuratedDuel.whenChooseP1
      : matchedCuratedDuel.whenChooseP2;
    const p2Tip = isNormalOrder
      ? matchedCuratedDuel.whenChooseP2
      : matchedCuratedDuel.whenChooseP1;

    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 text-xs shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-900/75">
        <p className="leading-relaxed text-slate-700 dark:text-slate-200">
          <strong className="font-extrabold text-[#0082B8] dark:text-sky-300">
            {s.quickVerdict}
          </strong>{" "}
          {matchedCuratedDuel.verdictSummary}
        </p>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
            <strong
              className={
                mode === "models"
                  ? "text-[#0082B8] dark:text-sky-300"
                  : "text-[#6129E0] dark:text-purple-300"
              }
            >
              {mode === "models" ? "🟦" : "🟣"} {p1Name}:
            </strong>{" "}
            {p1Tip}
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
            <strong
              className={
                mode === "models"
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-[#0082B8] dark:text-sky-300"
              }
            >
              {mode === "models" ? "🟧" : "🟦"} {p2Name}:
            </strong>{" "}
            {p2Tip}
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // MODO 1: MODELOS VS
  // =========================================================================
  if (mode === "models") {
    const m1Leading = modelWins.p1Wins > modelWins.p2Wins;
    const m2Leading = modelWins.p2Wins > modelWins.p1Wins;

    return (
      <section className="space-y-5">
        {/* Duelos Clássicos em 1 Toque */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {MODEL_PRESETS.map((preset) => {
            const isActive =
              (p1ModelId === preset.p1 && p2ModelId === preset.p2) ||
              (p1ModelId === preset.p2 && p2ModelId === preset.p1);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  playTapSfx();
                  setP1ModelId(preset.p1);
                  setP2ModelId(preset.p2);
                  setOpenModelPicker(null);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 ${isActive
                    ? "border-[#00A1E0] bg-[#F0FAFE] text-[#0082B8] ring-1 ring-[#00A1E0]/40 dark:border-sky-400 dark:bg-[#00A1E0]/20 dark:text-sky-200"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#00A1E0] hover:text-[#0082B8] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  }`}
              >
                {s.modelPresets[preset.id]}
              </button>
            );
          })}
        </div>

        {renderShareBar()}
        {renderQuickVerdict()}

        {/* PALCO CENTRAL P1 VS P2 */}
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#F0FAFE] via-white to-amber-50/50 p-4 text-slate-900 shadow-sm sm:p-6 dark:border-slate-800 dark:from-[#0F172A] dark:via-[#07263B] dark:to-[#0F172A] dark:text-white dark:shadow-xl">
          <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
            {/* Card P1 */}
            <div
              className={`rounded-2xl border-2 p-3 transition-all sm:p-4 ${openModelPicker === "p1"
                ? "border-[#00A1E0] bg-[#F0FAFE] ring-2 ring-[#00A1E0]/35 dark:bg-[#00A1E0]/15"
                : m1Leading
                  ? "border-[#00A1E0] bg-white shadow-[0_0_28px_rgba(0,161,224,0.45)] ring-2 ring-[#00A1E0]/60 dark:bg-slate-900/85 dark:shadow-[0_0_34px_rgba(0,161,224,0.6)]"
                  : "border-[#00A1E0]/45 bg-white dark:bg-slate-900/75"
                }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {m1.costLabel}
                </span>
                {m1Resolved.isAdjustable ? (
                  <span className="rounded-full bg-[#00A1E0]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#0082B8] dark:bg-[#00A1E0]/20 dark:text-sky-300">
                    🎛️ {m1Resolved.effectiveLevel}
                    {m1Resolved.isCapped ? s.maxSuffix : ""}
                  </span>
                ) : m1.thinkingLevels ? (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    🧠 {m1.thinkingLevels}
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {s.noSelector}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setOpenModelPicker((prev) => (prev === "p1" ? null : "p1"));
                }}
                aria-expanded={openModelPicker === "p1"}
                className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-xl border border-[#00A1E0]/50 bg-[#F0FAFE] px-3 py-2 text-left text-slate-900 transition-colors hover:border-[#00A1E0] dark:border-[#00A1E0]/60 dark:bg-[#0F172A]/90 dark:text-white dark:hover:bg-[#0F172A]"
              >
                <span className="font-display truncate text-xs sm:text-base">
                  {m1.shortName}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#00A1E0]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#0082B8] dark:bg-[#00A1E0]/20 dark:text-sky-300">
                  {s.swap}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${openModelPicker === "p1" ? "rotate-180" : ""
                      }`}
                  />
                </span>
              </button>

              <div className="mt-2.5 flex items-center gap-2.5">
                <ModelAvatar modelId={m1.id} size="lg" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#0082B8] dark:text-sky-300">
                    {m1.family.toUpperCase()} •{" "}
                    {m1.environment === "antigravity"
                      ? s.envAntigravity
                      : m1.environment === "both"
                        ? s.envBoth
                        : s.envApi}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-300">
                    {m1.superpower}
                  </p>
                </div>
              </div>
            </div>

            {/* Emblema VS */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFA300] font-display text-xs font-black text-slate-950 shadow-md sm:h-12 sm:w-12 sm:text-sm dark:border-[#0F172A]">
              VS
            </div>

            {/* Card P2 */}
            <div
              className={`rounded-2xl border-2 p-3 transition-all sm:p-4 ${openModelPicker === "p2"
                ? "border-[#FFA300] bg-amber-50/70 ring-2 ring-[#FFA300]/35 dark:bg-[#FFA300]/15"
                : m2Leading
                  ? "border-[#FFA300] bg-white shadow-[0_0_28px_rgba(255,163,0,0.5)] ring-2 ring-[#FFA300]/70 dark:bg-slate-900/85 dark:shadow-[0_0_34px_rgba(255,163,0,0.6)]"
                  : "border-[#FFA300]/60 bg-white dark:bg-slate-900/75"
                }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  {m2.costLabel}
                </span>
                {m2Resolved.isAdjustable ? (
                  <span className="rounded-full bg-[#FFA300]/20 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-[#FFA300]/20 dark:text-amber-300">
                    🎛️ {m2Resolved.effectiveLevel}
                    {m2Resolved.isCapped ? s.maxSuffix : ""}
                  </span>
                ) : m2.thinkingLevels ? (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    🧠 {m2.thinkingLevels}
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {s.noSelector}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setOpenModelPicker((prev) => (prev === "p2" ? null : "p2"));
                }}
                aria-expanded={openModelPicker === "p2"}
                className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-xl border border-[#FFA300]/70 bg-amber-50/80 px-3 py-2 text-left text-slate-900 transition-colors hover:border-[#FFA300] dark:border-[#FFA300]/60 dark:bg-[#0F172A]/90 dark:text-white dark:hover:bg-[#0F172A]"
              >
                <span className="font-display truncate text-xs sm:text-base">
                  {m2.shortName}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFA300]/25 px-2 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-[#FFA300]/20 dark:text-amber-300">
                  {s.swap}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${openModelPicker === "p2" ? "rotate-180" : ""
                      }`}
                  />
                </span>
              </button>

              <div className="mt-2.5 flex items-center justify-end gap-2.5 text-right">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {m2.family.toUpperCase()} •{" "}
                    {m2.environment === "antigravity"
                      ? s.envAntigravity
                      : m2.environment === "both"
                        ? s.envBoth
                        : s.envApi}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-300">
                    {m2.superpower}
                  </p>
                </div>
                <ModelAvatar modelId={m2.id} size="lg" flip />
              </div>
            </div>
          </div>

          {/* Menu Popover de Seleção de Modelo */}
          <AnimatePresence>
            {openModelPicker && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className={`mt-3 rounded-2xl border-2 bg-white p-3.5 text-slate-900 shadow-xl dark:bg-[#0B1220] dark:text-white ${openModelPicker === "p1"
                  ? "border-[#00A1E0]"
                  : "border-[#FFA300]"
                  }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold">
                    {openModelPicker === "p1"
                      ? s.chooseModelP1
                      : s.chooseModelP2}
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "all", label: s.filterAll },
                        { id: "antigravity", label: s.filterAntigravity },
                        { id: "gemini", label: s.filterGemini },
                        { id: "claude", label: s.filterClaude },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setRosterFilter(f.id)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${rosterFilter === f.id
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                          }`}
                      >
                        {f.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setOpenModelPicker(null)}
                      className="ml-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                    >
                      <X className="h-3 w-3" />
                      {s.close}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {filteredRoster.map((m) => {
                    const isCurrent =
                      (openModelPicker === "p1" && m.id === p1ModelId) ||
                      (openModelPicker === "p2" && m.id === p2ModelId);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          playTapSfx();
                          if (openModelPicker === "p1") setP1ModelId(m.id);
                          else setP2ModelId(m.id);
                          setOpenModelPicker(null);
                        }}
                        className={`flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all active:scale-95 ${isCurrent
                          ? openModelPicker === "p1"
                            ? "border-[#00A1E0] bg-[#F0FAFE] dark:bg-[#00A1E0]/20"
                            : "border-[#FFA300] bg-amber-50 dark:bg-[#FFA300]/20"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-slate-500"
                          }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase ${m.family === "claude"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                              : "bg-blue-100 text-blue-800 dark:bg-sky-500/20 dark:text-sky-300"
                              }`}
                          >
                            {m.family}
                          </span>
                          <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">
                            {m.environment === "antigravity"
                              ? s.envShortAgy
                              : m.environment === "both"
                                ? s.envShortBoth
                                : s.envApi}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2">
                          <ModelAvatar modelId={m.id} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                              {m.shortName}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">
                              {m.costLabel}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Placar de Atributos Frente a Frente */}
          <div className="mt-5 space-y-2.5 rounded-2xl bg-white/90 p-3.5 ring-1 ring-slate-200/80 sm:p-4 dark:bg-slate-950/55 dark:ring-slate-800">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
              <VictoryCrown
                wins={modelWins.p1Wins}
                isLeading={m1Leading}
                align="left"
              />
              <span>{s.headToHead}</span>
              <VictoryCrown
                wins={modelWins.p2Wins}
                isLeading={m2Leading}
                align="right"
              />
            </div>

            {MODEL_STAT_ROWS.map((row) => {
              const v1 = m1Resolved.metrics[row.key];
              const v2 = m2Resolved.metrics[row.key];
              const d1 =
                row.key === "velocidade" ||
                  row.key === "raciocinio" ||
                  row.key === "economiaCusto"
                  ? m1Resolved.deltas[row.key]
                  : 0;
              const d2 =
                row.key === "velocidade" ||
                  row.key === "raciocinio" ||
                  row.key === "economiaCusto"
                  ? m2Resolved.deltas[row.key]
                  : 0;
              const w1 = v1 > v2;
              const w2 = v2 > v1;

              return (
                <div key={row.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span
                      className={`flex items-center gap-1 ${w1
                        ? "text-[#0082B8] dark:text-[#3EC0EF]"
                        : "text-slate-500 dark:text-slate-400"
                        }`}
                    >
                      {w1 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                      {v1}/5
                      {d1 !== 0 && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${d1 > 0
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                              : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                            }`}
                        >
                          {d1 > 0 ? `+${d1}` : d1}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-slate-800 dark:text-slate-200">
                      {s[row.labelKey] as string}
                    </span>
                    <span
                      className={`flex items-center gap-1 ${w2
                        ? "text-amber-700 dark:text-[#FFA300]"
                        : "text-slate-500 dark:text-slate-400"
                        }`}
                    >
                      {d2 !== 0 && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${d2 > 0
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                              : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                            }`}
                        >
                          {d2 > 0 ? `+${d2}` : d2}
                        </span>
                      )}
                      {v2}/5
                      {w2 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="flex h-2 justify-end overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#00A1E0] transition-all duration-300"
                        style={{ width: `${(v1 / 5) * 100}%` }}
                      />
                    </div>
                    <div className="flex h-2 justify-start overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#FFA300] transition-all duration-300"
                        style={{ width: `${(v2 / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Medidor Interativo de Esforço do Antigravity (Vinculado aos Lutadores) */}
          <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-950/65">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                {s.effortMeter}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ANTIGRAVITY_SPECIAL_INFO.thinkingLevels.map((lvl, idx) => {
                  const isLockedExtra =
                    lvl.level === "Extra" && isExtraLockedForPair;
                  const isActive = effectiveThinkingIdx === idx;
                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      disabled={isLockedExtra}
                      title={
                        isLockedExtra
                          ? s.lockedExtraTitle
                          : undefined
                      }
                      onClick={() => {
                        if (isLockedExtra) return;
                        playTapSfx();
                        setActiveThinkingIdx(idx);
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-extrabold transition-all ${isLockedExtra
                          ? "cursor-not-allowed bg-slate-100 text-slate-400 opacity-50 dark:bg-slate-800/70 dark:text-slate-500"
                          : isActive
                            ? "bg-[#00A1E0] text-white shadow-sm"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        }`}
                    >
                      {isLockedExtra ? `🔒 ${lvl.level}` : lvl.level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Faixa de vínculo com os lutadores atuais */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-[11px] dark:bg-slate-900/80">
              {hasAdjustableModel ? (
                <>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold ${m1Resolved.isAdjustable
                          ? "bg-[#00A1E0]/15 text-[#0082B8] dark:bg-[#00A1E0]/20 dark:text-sky-300"
                          : "bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                    >
                      🟦 {m1.shortName}:{" "}
                      {m1Resolved.isAdjustable
                        ? m1Resolved.isCapped
                          ? fmt(s.lockedAt, { level: m1Resolved.effectiveLevel })
                          : fmt(s.active, { level: m1Resolved.effectiveLevel })
                        : m1.thinkingLevels ?? s.fixed}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-bold ${m2Resolved.isAdjustable
                          ? "bg-[#FFA300]/20 text-amber-800 dark:bg-[#FFA300]/20 dark:text-amber-300"
                          : "bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                    >
                      🟧 {m2.shortName}:{" "}
                      {m2Resolved.isAdjustable
                        ? m2Resolved.isCapped
                          ? fmt(s.lockedAt, { level: m2Resolved.effectiveLevel })
                          : fmt(s.active, { level: m2Resolved.effectiveLevel })
                        : m2.thinkingLevels ?? s.fixed}
                    </span>
                  </div>
                  {isExtraLockedForPair && (
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      {s.extraNote}
                    </span>
                  )}
                </>
              ) : (
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {fmt(s.fixedMetrics, { a: m1.shortName, b: m2.shortName })}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playTapSfx();
                      setP2ModelId("gemini-4-neon");
                    }}
                    className="rounded-full bg-[#00A1E0] px-3 py-1 text-[11px] font-extrabold text-white transition-all hover:bg-[#0082B8] active:scale-95"
                  >
                    {s.tryWithNeon}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-900/70">
                <span className="font-bold text-slate-500">{s.speedLabel}</span>{" "}
                <strong className="text-[#00A1E0]">
                  {"▮".repeat(thinkingSample.speed)}
                  {"▯".repeat(5 - thinkingSample.speed)}
                </strong>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-900/70">
                <span className="font-bold text-slate-500">{s.depthLabel}</span>{" "}
                <strong className="text-[#6129E0] dark:text-purple-400">
                  {"▮".repeat(thinkingSample.depth)}
                  {"▯".repeat(5 - thinkingSample.depth)}
                </strong>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3 text-xs dark:bg-slate-900/70">
                <span className="font-bold text-slate-500">{s.quotaLabel}</span>{" "}
                <strong className="text-[#FFA300]">
                  {"▮".repeat(thinkingSample.quota)}
                  {"▯".repeat(5 - thinkingSample.quota)}
                </strong>
              </div>
            </div>

            <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
              <strong>{thinkingSample.level}:</strong> {thinkingSample.usage} •{" "}
              <span className="text-[#0082B8] dark:text-sky-300">
                🎨 {nanoBanana.name}:
              </span>{" "}
              {nanoBanana.description}
            </p>
          </div>

          {/* Tags Ultra-Objetivas (Use vs Evite) */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-950/45 dark:ring-slate-800">
              <span className="text-[11px] font-extrabold text-[#0082B8] dark:text-sky-300">
                {s.whenUseAvoid}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {m1.useTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#00A1E0]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#036994] dark:bg-[#00A1E0]/20 dark:text-sky-200"
                  >
                    ✅ {t}
                  </span>
                ))}
                {m1.avoidTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200"
                  >
                    🚫 {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-950/45 dark:ring-slate-800">
              <span className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                {s.whenUseAvoid}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {m2.useTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-[#FFA300]/20 dark:text-amber-200"
                  >
                    ✅ {t}
                  </span>
                ))}
                {m2.avoidTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200"
                  >
                    🚫 {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MODO 2: CONCEITOS VS (EXATAMENTE NO MESMO FORMATO ARENA VS DOS MODELOS)
  // =========================================================================
  const c1Leading = conceptWins.p1Wins > conceptWins.p2Wins;
  const c2Leading = conceptWins.p2Wins > conceptWins.p1Wins;

  return (
    <section className="space-y-5">
      {/* Duelos Clássicos de Conceitos em 1 Toque */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CONCEPT_PRESETS.map((preset) => {
          const isActive =
            (p1ConceptId === preset.p1 && p2ConceptId === preset.p2) ||
            (p1ConceptId === preset.p2 && p2ConceptId === preset.p1);
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                playTapSfx();
                setP1ConceptId(preset.p1);
                setP2ConceptId(preset.p2);
                setOpenConceptPicker(null);
              }}
              className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 ${isActive
                  ? "border-[#6129E0] bg-purple-50 text-[#6129E0] ring-1 ring-[#6129E0]/35 dark:border-purple-400 dark:bg-[#6129E0]/25 dark:text-purple-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#00A1E0] hover:text-[#0082B8] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                }`}
            >
              {s.conceptPresets[preset.id]}
            </button>
          );
        })}
      </div>

      {renderShareBar()}
      {renderQuickVerdict()}

      {/* PALCO CENTRAL CONCEITO P1 VS P2 (Identidade Roxo #6129E0 vs Azul #00A1E0) */}
      <div className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-purple-50/70 via-white to-[#F0FAFE] p-4 text-slate-900 shadow-sm sm:p-6 dark:border-purple-900/50 dark:from-[#17112B] dark:via-[#0F172A] dark:to-[#07263B] dark:text-white dark:shadow-xl">
        <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
          {/* Card Conceito P1 */}
          <div
            className={`rounded-2xl border-2 p-3 transition-all sm:p-4 ${openConceptPicker === "p1"
              ? "border-[#6129E0] bg-purple-50 ring-2 ring-[#6129E0]/35 dark:bg-[#6129E0]/20"
              : c1Leading
                ? "border-[#6129E0] bg-white shadow-[0_0_28px_rgba(97,41,224,0.42)] ring-2 ring-[#6129E0]/60 dark:bg-slate-900/85 dark:shadow-[0_0_34px_rgba(97,41,224,0.65)]"
                : "border-[#6129E0]/45 bg-white dark:bg-slate-900/75"
              }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                {c1.shortTag}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                setOpenConceptPicker((prev) => (prev === "p1" ? null : "p1"));
              }}
              aria-expanded={openConceptPicker === "p1"}
              className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-xl border border-[#6129E0]/45 bg-purple-50/80 px-3 py-2 text-left text-slate-900 transition-colors hover:border-[#6129E0] dark:border-[#6129E0]/60 dark:bg-[#0F172A]/90 dark:text-white dark:hover:bg-[#0F172A]"
            >
              <span className="font-display truncate text-xs sm:text-base">
                {c1.shortName}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#6129E0]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#6129E0] dark:bg-[#6129E0]/30 dark:text-purple-300">
                {s.swap}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${openConceptPicker === "p1" ? "rotate-180" : ""
                    }`}
                />
              </span>
            </button>

            <div className="mt-2.5 flex items-center gap-2.5">
              <ConceptAvatar conceptId={c1.id} size="lg" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#6129E0] dark:text-purple-300">
                  {c1.roleLabel}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-300">
                  {c1.oneLiner}
                </p>
              </div>
            </div>
          </div>

          {/* Emblema VS Central */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFA300] font-display text-xs font-black text-slate-950 shadow-md sm:h-12 sm:w-12 sm:text-sm dark:border-[#0F172A]">
            VS
          </div>

          {/* Card Conceito P2 */}
          <div
            className={`rounded-2xl border-2 p-3 transition-all sm:p-4 ${openConceptPicker === "p2"
              ? "border-[#00A1E0] bg-[#F0FAFE] ring-2 ring-[#00A1E0]/35 dark:bg-[#00A1E0]/15"
              : c2Leading
                ? "border-[#00A1E0] bg-white shadow-[0_0_28px_rgba(0,161,224,0.45)] ring-2 ring-[#00A1E0]/60 dark:bg-slate-900/85 dark:shadow-[0_0_34px_rgba(0,161,224,0.6)]"
                : "border-[#00A1E0]/50 bg-white dark:bg-slate-900/75"
              }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                {c2.shortTag}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapSfx();
                setOpenConceptPicker((prev) => (prev === "p2" ? null : "p2"));
              }}
              aria-expanded={openConceptPicker === "p2"}
              className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-xl border border-[#00A1E0]/50 bg-[#F0FAFE] px-3 py-2 text-left text-slate-900 transition-colors hover:border-[#00A1E0] dark:border-[#00A1E0]/60 dark:bg-[#0F172A]/90 dark:text-white dark:hover:bg-[#0F172A]"
            >
              <span className="font-display truncate text-xs sm:text-base">
                {c2.shortName}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#00A1E0]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#0082B8] dark:bg-[#00A1E0]/20 dark:text-sky-300">
                {s.swap}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${openConceptPicker === "p2" ? "rotate-180" : ""
                    }`}
                />
              </span>
            </button>

            <div className="mt-2.5 flex items-center justify-end gap-2.5 text-right">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#0082B8] dark:text-sky-300">
                  {c2.roleLabel}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-300">
                  {c2.oneLiner}
                </p>
              </div>
              <ConceptAvatar conceptId={c2.id} size="lg" />
            </div>
          </div>
        </div>

        {/* Menu Popover de Seleção de Conceito */}
        <AnimatePresence>
          {openConceptPicker && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className={`mt-3 rounded-2xl border-2 bg-white p-3.5 text-slate-900 shadow-xl dark:bg-[#0B1220] dark:text-white ${openConceptPicker === "p1"
                ? "border-[#6129E0]"
                : "border-[#00A1E0]"
                }`}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold">
                  {openConceptPicker === "p1"
                    ? s.chooseConceptP1
                    : s.chooseConceptP2}
                </span>
                <button
                  type="button"
                  onClick={() => setOpenConceptPicker(null)}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <X className="h-3 w-3" />
                  {s.close}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                {locConcepts.map((c) => {
                  const isCurrent =
                    (openConceptPicker === "p1" && c.id === p1ConceptId) ||
                    (openConceptPicker === "p2" && c.id === p2ConceptId);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        playTapSfx();
                        if (openConceptPicker === "p1") setP1ConceptId(c.id);
                        else setP2ConceptId(c.id);
                        setOpenConceptPicker(null);
                      }}
                      className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition-all active:scale-95 ${isCurrent
                        ? openConceptPicker === "p1"
                          ? "border-[#6129E0] bg-purple-50 dark:bg-[#6129E0]/20"
                          : "border-[#00A1E0] bg-[#F0FAFE] dark:bg-[#00A1E0]/20"
                        : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-slate-500"
                        }`}
                    >
                      <ConceptAvatar conceptId={c.id} size="sm" />
                      <div className="min-w-0">
                        <span className="block truncate text-[9px] font-extrabold uppercase text-[#6129E0] dark:text-purple-300">
                          {c.shortTag}
                        </span>
                        <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                          {c.shortName}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Placar de Atributos Frente a Frente */}
        <div className="mt-5 space-y-2.5 rounded-2xl bg-white/90 p-3.5 ring-1 ring-slate-200/80 sm:p-4 dark:bg-slate-950/55 dark:ring-slate-800">
          <div className="flex items-center justify-between text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
            <VictoryCrown
              wins={conceptWins.p1Wins}
              isLeading={c1Leading}
              align="left"
            />
            <span>{s.headToHead}</span>
            <VictoryCrown
              wins={conceptWins.p2Wins}
              isLeading={c2Leading}
              align="right"
            />
          </div>

          {CONCEPT_STAT_ROWS.map((row) => {
            const v1 = c1.metrics[row.key];
            const v2 = c2.metrics[row.key];
            const w1 = v1 > v2;
            const w2 = v2 > v1;

            return (
              <div key={row.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={`flex items-center gap-1 ${w1
                      ? "text-[#6129E0] dark:text-purple-300"
                      : "text-slate-500 dark:text-slate-400"
                      }`}
                  >
                    {w1 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                    {v1}/5
                  </span>
                  <span className="text-[11px] text-slate-800 dark:text-slate-200">
                    {s[row.labelKey] as string}
                  </span>
                  <span
                    className={`flex items-center gap-1 ${w2
                      ? "text-[#0082B8] dark:text-[#3EC0EF]"
                      : "text-slate-500 dark:text-slate-400"
                      }`}
                  >
                    {v2}/5
                    {w2 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="flex h-2 justify-end overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#6129E0] transition-all duration-300"
                      style={{ width: `${(v1 / 5) * 100}%` }}
                    />
                  </div>
                  <div className="flex h-2 justify-start overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#00A1E0] transition-all duration-300"
                      style={{ width: `${(v2 / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags Ultra-Objetivas + Exemplo de 1 Linha */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-950/45 dark:ring-slate-800">
            <span className="text-[11px] font-extrabold text-[#6129E0] dark:text-purple-300">
              {s.whenUseAvoid}
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {c1.useTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-[#6129E0] dark:bg-[#6129E0]/25 dark:text-purple-200"
                >
                  ✅ {t}
                </span>
              ))}
              {c1.avoidTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200"
                >
                  🚫 {t}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {fmt(s.exampleShort, { text: c1.miniExample })}
            </p>
          </div>

          <div className="rounded-2xl bg-white/90 p-3 ring-1 ring-slate-200/80 dark:bg-slate-950/45 dark:ring-slate-800">
            <span className="text-[11px] font-extrabold text-[#0082B8] dark:text-sky-300">
              {s.whenUseAvoid}
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {c2.useTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#00A1E0]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#036994] dark:bg-[#00A1E0]/20 dark:text-sky-200"
                >
                  ✅ {t}
                </span>
              ))}
              {c2.avoidTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200"
                >
                  🚫 {t}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {fmt(s.exampleShort, { text: c2.miniExample })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
