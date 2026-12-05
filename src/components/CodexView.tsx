"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Check,
  ChevronDown,
  Crown,
  FileText,
  Info,
  Share2,
  Trophy,
} from "lucide-react";
import {
  ANTIGRAVITY_SPECIAL_INFO,
  getModelById,
  resolveModelWithThinking,
} from "@/data/modelsData";
import { getConceptById } from "@/data/conceptsData";
import { findCuratedDuelByPair } from "@/data/seoData";
import { localizeDuel } from "@/data/seoData.en";
import {
  AIModelSpec,
  ConceptId,
  ConceptMetricProfile,
  ConceptSpec,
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
import {
  ArenaPopupModal,
  ConceptSpecModalContent,
  DuelVerdictModalContent,
  ModelSpecModalContent,
  RoundBreakdownModalContent,
  ThinkingInfoModalContent,
} from "@/components/ArenaPopupModal";
import { playTapSfx } from "@/utils/soundEffects";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { CODEX_STRINGS, fmt, type CodexStrings } from "@/i18n/codexStrings";
import { localizeThinkingInfo } from "@/i18n/localize";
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
  { id: "daily", p1: "claude-sonnet", p2: "gemini-flash" },
  { id: "slides-reports", p1: "claude-sonnet", p2: "gemini-pro" },
  { id: "antigravity", p1: "gemini-4-hydrogen", p2: "gemini-4-neon" },
  { id: "heavy", p1: "claude-opus", p2: "gemini-4-carbon" },
  { id: "orch", p1: "antigravity-orchestrator", p2: "claude-opus" },
  { id: "scale", p1: "claude-haiku", p2: "gemini-flash-lite" },
];

const CONCEPT_PRESETS: Array<{
  id: string;
  p1: ConceptId;
  p2: ConceptId;
}> = [
  { id: "ml-llm", p1: "machine-learning", p2: "gen-ai-llms" },
  { id: "llm-rag", p1: "gen-ai-llms", p2: "rag" },
  { id: "llm-agent", p1: "gen-ai-llms", p2: "ai-agents" },
  { id: "pln-rag", p1: "pln", p2: "rag" },
  { id: "rag-agent", p1: "rag", p2: "ai-agents" },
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

function sumModelMetrics(m: ModelMetricProfile): number {
  return (
    m.velocidade +
    m.raciocinio +
    m.economiaCusto +
    m.multimodalidade +
    m.janelaContexto
  );
}

function sumConceptMetrics(m: ConceptMetricProfile): number {
  return (
    m.velocidade + m.economia + m.criacao + m.dadosPrivados + m.autonomia
  );
}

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
  const { registerDuel, registerDeepRead, registerShare, bestBySlot } =
    useProgress();

  // Estado Modelos VS
  const [p1ModelId, setP1ModelId] = useState<ModelId>(
    initialModelPair?.p1 ?? "claude-sonnet"
  );
  const [p2ModelId, setP2ModelId] = useState<ModelId>(
    initialModelPair?.p2 ?? "gemini-4-neon"
  );
  const [openModelPicker, setOpenModelPicker] = useState<"p1" | "p2" | null>(
    null
  );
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

  // Modais de Popup Cards
  const [modalFighterModel, setModalFighterModel] = useState<{
    spec: AIModelSpec;
    metrics: ModelMetricProfile;
    accent: "blue" | "amber";
  } | null>(null);
  const [modalFighterConcept, setModalFighterConcept] = useState<{
    spec: ConceptSpec;
    accent: "purple" | "blue";
  } | null>(null);
  const [verdictModalOpen, setVerdictModalOpen] = useState(false);
  const [thinkingModalOpen, setThinkingModalOpen] = useState(false);
  const [activeRoundKey, setActiveRoundKey] = useState<string | null>(null);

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
    registerDuel(duelKey, mode);
  }, [duelKey, mode, registerDuel]);

  const m1 = locModels.find((m) => m.id === p1ModelId) ?? locModels[0];
  const m2 = locModels.find((m) => m.id === p2ModelId) ?? locModels[1];

  const c1 = locConcepts.find((c) => c.id === p1ConceptId) ?? locConcepts[2];
  const c2 = locConcepts.find((c) => c.id === p2ConceptId) ?? locConcepts[3];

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

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({ title, url: absoluteUrl });
        registerShare(duelKey);
        return;
      } catch {
        // Fallback para clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(absoluteUrl);
      registerShare(duelKey);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      setCopiedShare(false);
    }
  };

  const openModelPopup = (
    spec: AIModelSpec,
    metrics: ModelMetricProfile,
    accent: "blue" | "amber",
    el?: HTMLElement | null
  ) => {
    playTapSfx();
    registerDeepRead(`fighter:${spec.id}`, el);
    setModalFighterModel({ spec, metrics, accent });
  };

  const openConceptPopup = (
    spec: ConceptSpec,
    accent: "purple" | "blue",
    el?: HTMLElement | null
  ) => {
    playTapSfx();
    registerDeepRead(`fighter:${spec.id}`, el);
    setModalFighterConcept({ spec, accent });
  };

  const renderArenaRingHeader = (isModelsMode: boolean) => {
    const isTie = isModelsMode
      ? modelWins.p1Wins === modelWins.p2Wins
      : conceptWins.p1Wins === conceptWins.p2Wins;

    return (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
              isModelsMode
                ? "bg-rose-100 text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300"
                : "bg-purple-100 text-[#6129E0] dark:bg-purple-950/60 dark:text-purple-300"
            }`}
          >
            {isModelsMode ? s.arenaBadgeModels : s.arenaBadgeConcepts}
          </span>
          <span className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
            {isModelsMode
              ? `${m1.shortName} vs ${m2.shortName}`
              : `${c1.shortName} vs ${c2.shortName}`}
            {isTie ? ` • ${s.tieBadge}` : ""}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {matchedCuratedDuel && (
            <button
              type="button"
              onClick={(e) => {
                playTapSfx();
                registerDeepRead(
                  `verdict:${matchedCuratedDuel.slug}`,
                  e.currentTarget
                );
                setVerdictModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFA300] px-3 py-1.5 text-[11px] font-extrabold text-slate-950 shadow-sm transition-all hover:brightness-105 active:scale-95"
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>{s.verdictBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleShareDuel}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48]/15 px-3 py-1.5 text-[11px] font-extrabold text-[#BE123C] transition-all hover:bg-[#E11D48]/25 active:scale-95 dark:bg-rose-500/20 dark:text-rose-300"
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
  };

  const renderPowerClashBar = (
    p1Total: number,
    p2Total: number,
    p1Color: string,
    p2Color: string
  ) => {
    const sum = p1Total + p2Total;
    const p1Pct = sum > 0 ? Math.round((p1Total / sum) * 100) : 50;
    return (
      <div className="rounded-2xl bg-slate-50/90 p-2.5 ring-1 ring-slate-200/70 dark:bg-slate-900/70 dark:ring-slate-800">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-extrabold">
          <span className="tabular-nums text-slate-800 dark:text-slate-100">
            {p1Total} {s.ptsSuffix}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {s.powerClashLabel}
          </span>
          <span className="tabular-nums text-slate-800 dark:text-slate-100">
            {p2Total} {s.ptsSuffix}
          </span>
        </div>
        <div className="relative flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${p1Pct}%`, backgroundColor: p1Color }}
          />
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${100 - p1Pct}%`, backgroundColor: p2Color }}
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] drop-shadow"
            style={{ left: `${p1Pct}%` }}
          >
            ⚡
          </span>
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
    const m1Total = sumModelMetrics(m1Resolved.metrics);
    const m2Total = sumModelMetrics(m2Resolved.metrics);
    const activeModelRound = activeRoundKey
      ? MODEL_STAT_ROWS.find((r) => r.key === activeRoundKey)
      : undefined;

    return (
      <section className="space-y-4">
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
                className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                  isActive
                    ? "border-[#E11D48] bg-rose-50 text-[#BE123C] ring-1 ring-[#E11D48]/40 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-200"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#E11D48] hover:text-[#BE123C] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                {s.modelPresets[preset.id]}
              </button>
            );
          })}
        </div>

        {/* PALCO CENTRAL P1 VS P2 */}
        <div className="camis-surface-card relative p-4 text-slate-900 shadow-sm sm:p-6 dark:text-white dark:shadow-xl">
          {bestBySlot.crest && (
            <img
              src={bestBySlot.crest.crest}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 h-5 w-5 opacity-25"
            />
          )}
          {renderArenaRingHeader(true)}

          <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
            {/* Card P1 */}
            <div
              className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3 transition-all sm:p-4 ${
                openModelPicker === "p1"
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
                <div className="flex items-center gap-1">
                  {m1Leading && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      👑
                    </span>
                  )}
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
              </div>

              {/* Área Principal Clicável -> Popup da Ficha */}
              <button
                type="button"
                onClick={(e) =>
                  openModelPopup(m1, m1Resolved.metrics, "blue", e.currentTarget)
                }
                title={s.tapForDetails}
                className="group mt-3 flex flex-col items-center gap-2 rounded-2xl p-2 text-center transition-colors hover:bg-[#F0FAFE]/80 active:scale-[0.98] dark:hover:bg-slate-800/60"
              >
                <ModelAvatar modelId={m1.id} size="xl" />
                <div className="min-w-0">
                  <p className="font-display tier-foil-title truncate text-sm sm:text-lg">
                    {m1.shortName}
                  </p>
                  <p className="text-[10px] font-bold text-[#0082B8] dark:text-sky-300">
                    {m1.family.toUpperCase()} •{" "}
                    {m1.environment === "antigravity"
                      ? s.envAntigravity
                      : m1.environment === "both"
                        ? s.envBoth
                        : s.envApi}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-300">
                    {m1.superpower}
                  </p>
                </div>
              </button>

              {/* Ações P1: Ficha + Trocar */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) =>
                    openModelPopup(
                      m1,
                      m1Resolved.metrics,
                      "blue",
                      e.currentTarget
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-sky-100 hover:text-[#036994] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <FileText className="h-3 w-3" />
                  <span>{s.openFighterCard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    setOpenModelPicker("p1");
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#00A1E0]/15 px-2.5 py-1.5 text-[11px] font-extrabold text-[#0082B8] transition-colors hover:bg-[#00A1E0]/25 dark:bg-[#00A1E0]/20 dark:text-sky-300"
                >
                  <span>{s.swap}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Emblema VS Central */}
            <div className="tier-vs-badge pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFA300] font-display text-xs font-black text-slate-950 shadow-lg ring-4 ring-white/80 sm:h-14 sm:w-14 sm:text-base dark:border-[#0F172A] dark:ring-slate-900/90">
              VS
            </div>

            {/* Card P2 */}
            <div
              className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3 transition-all sm:p-4 ${
                openModelPicker === "p2"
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
                <div className="flex items-center gap-1">
                  {m2Leading && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      👑
                    </span>
                  )}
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
              </div>

              {/* Área Principal Clicável -> Popup da Ficha */}
              <button
                type="button"
                onClick={(e) =>
                  openModelPopup(
                    m2,
                    m2Resolved.metrics,
                    "amber",
                    e.currentTarget
                  )
                }
                title={s.tapForDetails}
                className="group mt-3 flex flex-col items-center gap-2 rounded-2xl p-2 text-center transition-colors hover:bg-amber-50/70 active:scale-[0.98] dark:hover:bg-slate-800/60"
              >
                <ModelAvatar modelId={m2.id} size="xl" flip />
                <div className="min-w-0">
                  <p className="font-display tier-foil-title truncate text-sm sm:text-lg">
                    {m2.shortName}
                  </p>
                  <p className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    {m2.family.toUpperCase()} •{" "}
                    {m2.environment === "antigravity"
                      ? s.envAntigravity
                      : m2.environment === "both"
                        ? s.envBoth
                        : s.envApi}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-300">
                    {m2.superpower}
                  </p>
                </div>
              </button>

              {/* Ações P2: Ficha + Trocar */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) =>
                    openModelPopup(
                      m2,
                      m2Resolved.metrics,
                      "amber",
                      e.currentTarget
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-amber-100 hover:text-amber-900 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <FileText className="h-3 w-3" />
                  <span>{s.openFighterCard}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapSfx();
                    setOpenModelPicker("p2");
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#FFA300]/25 px-2.5 py-1.5 text-[11px] font-extrabold text-amber-900 transition-colors hover:bg-[#FFA300]/35 dark:bg-[#FFA300]/20 dark:text-amber-300"
                >
                  <span>{s.swap}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Placar de Atributos Frente a Frente + Cabo de Guerra + Rounds Clicáveis */}
          <div className="camis-subcard mt-5 space-y-2.5 rounded-2xl bg-white/90 p-3.5 ring-1 ring-slate-200/80 sm:p-4 dark:bg-slate-950/55 dark:ring-slate-800">
            {renderPowerClashBar(m1Total, m2Total, "#00A1E0", "#FFA300")}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
              <VictoryCrown
                wins={modelWins.p1Wins}
                isLeading={m1Leading}
                align="left"
              />
              <div className="text-center">
                <span className="font-display tier-foil-title block text-xs">
                  {s.headToHead}
                </span>
                <span className="block text-[9px] font-bold normal-case text-slate-400 dark:text-slate-500">
                  {s.tapRoundHint}
                </span>
              </div>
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
                <button
                  key={row.key}
                  type="button"
                  onClick={(e) => {
                    playTapSfx();
                    registerDeepRead(`round:models:${row.key}`, e.currentTarget);
                    setActiveRoundKey(row.key);
                  }}
                  className="block w-full space-y-1 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-slate-100/80 active:scale-[0.99] dark:hover:bg-slate-900/70"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span
                      className={`flex items-center gap-1 ${
                        w1
                          ? "text-[#0082B8] dark:text-[#3EC0EF]"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {w1 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                      {v1}/5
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
                    </span>
                    <span className="text-[11px] text-slate-800 underline decoration-dotted decoration-slate-300 underline-offset-4 dark:text-slate-200 dark:decoration-slate-700">
                      {s[row.labelKey] as string}
                    </span>
                    <span
                      className={`flex items-center gap-1 ${
                        w2
                          ? "text-amber-700 dark:text-[#FFA300]"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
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
                </button>
              );
            })}
          </div>

          {/* Medidor Enxuto de Esforço + Botão Popup */}
          <div className="camis-subcard mt-4 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-950/65">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display tier-foil-title text-xs">
                {s.effortMeter}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {ANTIGRAVITY_SPECIAL_INFO.thinkingLevels.map((lvl, idx) => {
                  const isLockedExtra =
                    lvl.level === "Extra" && isExtraLockedForPair;
                  const isActive = effectiveThinkingIdx === idx;
                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      disabled={isLockedExtra}
                      title={isLockedExtra ? s.lockedExtraTitle : undefined}
                      onClick={() => {
                        if (isLockedExtra) return;
                        playTapSfx();
                        setActiveThinkingIdx(idx);
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                        isLockedExtra
                          ? "cursor-not-allowed bg-slate-100 text-slate-400 opacity-50 dark:bg-slate-800/70 dark:text-slate-500"
                          : isActive
                            ? "bg-[#E11D48] text-white shadow-sm"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      }`}
                    >
                      {isLockedExtra ? `🔒 ${lvl.level}` : lvl.level}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={(e) => {
                    playTapSfx();
                    registerDeepRead("guide:thinking-levels", e.currentTarget);
                    setThinkingModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-extrabold text-[#036994] transition-colors hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
                >
                  <Info className="h-3 w-3" />
                  <span>{s.thinkingInfoBtn}</span>
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px] dark:bg-slate-900/80">
              {hasAdjustableModel ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      m1Resolved.isAdjustable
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
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      m2Resolved.isAdjustable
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
                    className="rounded-full bg-[#E11D48] px-3 py-1 text-[11px] font-extrabold text-white transition-all hover:bg-[#BE123C] active:scale-95"
                  >
                    {s.tryWithNeon}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 2 Mini-Cards Clicáveis de Resumo (abrem Ficha Completa) */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={(e) =>
                openModelPopup(m1, m1Resolved.metrics, "blue", e.currentTarget)
              }
              className="camis-subcard flex items-center justify-between gap-2 rounded-2xl bg-white/90 p-3 text-left ring-1 ring-slate-200/80 transition-colors hover:ring-[#00A1E0] dark:bg-slate-950/45 dark:ring-slate-800"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {m1.useTags.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#00A1E0]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#036994] dark:bg-[#00A1E0]/20 dark:text-sky-200"
                  >
                    ✅ {t}
                  </span>
                ))}
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {fmt(s.moreTags, {
                  n: m1.melhorPara.length + m1.evitarQuando.length,
                })}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) =>
                openModelPopup(m2, m2Resolved.metrics, "amber", e.currentTarget)
              }
              className="camis-subcard flex items-center justify-between gap-2 rounded-2xl bg-white/90 p-3 text-left ring-1 ring-slate-200/80 transition-colors hover:ring-[#FFA300] dark:bg-slate-950/45 dark:ring-slate-800"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {m2.useTags.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-[#FFA300]/20 dark:text-amber-200"
                  >
                    ✅ {t}
                  </span>
                ))}
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {fmt(s.moreTags, {
                  n: m2.melhorPara.length + m2.evitarQuando.length,
                })}
              </span>
            </button>
          </div>
        </div>

        {/* Popup Character Select (Trocar Lutador) */}
        <ArenaPopupModal
          open={openModelPicker !== null}
          onClose={() => setOpenModelPicker(null)}
          title={
            openModelPicker === "p1" ? s.chooseModelP1 : s.chooseModelP2
          }
          badge={s.arenaBadgeModels}
          accentColor={openModelPicker === "p1" ? "blue" : "amber"}
          closeLabel={s.close}
        >
          <div className="space-y-3">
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
                  onClick={() => {
                    playTapSfx();
                    setRosterFilter(f.id);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                    rosterFilter === f.id
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {filteredRoster.map((m) => {
                const isCurrent =
                  (openModelPicker === "p1" && m.id === p1ModelId) ||
                  (openModelPicker === "p2" && m.id === p2ModelId);
                const pts = sumModelMetrics(m.metrics);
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
                    className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-2.5 text-left transition-all active:scale-95 ${
                      isCurrent
                        ? openModelPicker === "p1"
                          ? "border-[#00A1E0] bg-[#F0FAFE] dark:bg-[#00A1E0]/20"
                          : "border-[#FFA300] bg-amber-50 dark:bg-[#FFA300]/20"
                        : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-slate-500"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                          m.family === "claude"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                            : "bg-blue-100 text-blue-800 dark:bg-sky-500/20 dark:text-sky-300"
                        }`}
                      >
                        {m.family}
                      </span>
                      <span className="text-[10px] font-extrabold tabular-nums text-slate-500 dark:text-slate-400">
                        {pts}/25 {s.ptsSuffix}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <ModelAvatar modelId={m.id} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                          {m.shortName}
                        </p>
                        <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                          {m.costLabel}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </ArenaPopupModal>

        {/* Popup Raio-X do Round */}
        <ArenaPopupModal
          open={Boolean(activeModelRound)}
          onClose={() => setActiveRoundKey(null)}
          title={
            activeModelRound
              ? (s[activeModelRound.labelKey] as string)
              : ""
          }
          badge={s.roundModalBadge}
          accentColor="crimson"
          closeLabel={s.close}
        >
          {activeModelRound && (
            <RoundBreakdownModalContent
              mode="models"
              statKey={activeModelRound.key}
              statLabel={s[activeModelRound.labelKey] as string}
              statDescription={s.statDescriptions[activeModelRound.key] ?? ""}
              p1={m1}
              p2={m2}
              v1={m1Resolved.metrics[activeModelRound.key]}
              v2={m2Resolved.metrics[activeModelRound.key]}
              d1={
                activeModelRound.key === "velocidade" ||
                activeModelRound.key === "raciocinio" ||
                activeModelRound.key === "economiaCusto"
                  ? m1Resolved.deltas[activeModelRound.key]
                  : 0
              }
              d2={
                activeModelRound.key === "velocidade" ||
                activeModelRound.key === "raciocinio" ||
                activeModelRound.key === "economiaCusto"
                  ? m2Resolved.deltas[activeModelRound.key]
                  : 0
              }
              onOpenP1={() => {
                setActiveRoundKey(null);
                openModelPopup(m1, m1Resolved.metrics, "blue");
              }}
              onOpenP2={() => {
                setActiveRoundKey(null);
                openModelPopup(m2, m2Resolved.metrics, "amber");
              }}
            />
          )}
        </ArenaPopupModal>

        {/* Popup Ficha do Modelo */}
        <ArenaPopupModal
          open={Boolean(modalFighterModel)}
          onClose={() => setModalFighterModel(null)}
          title={modalFighterModel?.spec.name ?? ""}
          badge={modalFighterModel?.spec.tierLabel}
          accentColor={modalFighterModel?.accent ?? "blue"}
          closeLabel={s.close}
        >
          {modalFighterModel && (
            <ModelSpecModalContent
              model={modalFighterModel.spec}
              effectiveMetrics={modalFighterModel.metrics}
            />
          )}
        </ArenaPopupModal>

        {/* Popup Veredito da Luta */}
        <ArenaPopupModal
          open={verdictModalOpen && Boolean(matchedCuratedDuel)}
          onClose={() => setVerdictModalOpen(false)}
          title={matchedCuratedDuel?.h1 ?? ""}
          badge={s.arenaBadgeModels}
          accentColor="crimson"
          closeLabel={s.close}
        >
          {matchedCuratedDuel && (
            <DuelVerdictModalContent
              duel={matchedCuratedDuel}
              p1={m1}
              p2={m2}
              showFullPageLink={showAnalysisLink}
              onNavigate={() => setVerdictModalOpen(false)}
            />
          )}
        </ArenaPopupModal>

        {/* Popup Detalhes de Thinking & Nano Banana */}
        <ArenaPopupModal
          open={thinkingModalOpen}
          onClose={() => setThinkingModalOpen(false)}
          title={s.thinkingModalTitle}
          badge={s.arenaBadgeModels}
          accentColor="blue"
          closeLabel={s.close}
        >
          <ThinkingInfoModalContent
            activeIdx={effectiveThinkingIdx}
            onSelectIdx={(idx) => setActiveThinkingIdx(idx)}
          />
        </ArenaPopupModal>
      </section>
    );
  }

  // =========================================================================
  // MODO 2: CONCEITOS VS
  // =========================================================================
  const c1Leading = conceptWins.p1Wins > conceptWins.p2Wins;
  const c2Leading = conceptWins.p2Wins > conceptWins.p1Wins;
  const c1Total = sumConceptMetrics(c1.metrics);
  const c2Total = sumConceptMetrics(c2.metrics);
  const activeConceptRound = activeRoundKey
    ? CONCEPT_STAT_ROWS.find((r) => r.key === activeRoundKey)
    : undefined;

  return (
    <section className="space-y-4">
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
              className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                isActive
                  ? "border-[#6129E0] bg-purple-50 text-[#6129E0] ring-1 ring-[#6129E0]/35 dark:border-purple-400 dark:bg-[#6129E0]/25 dark:text-purple-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#00A1E0] hover:text-[#0082B8] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              {s.conceptPresets[preset.id]}
            </button>
          );
        })}
      </div>

      {/* PALCO CENTRAL CONCEITO P1 VS P2 */}
      <div className="camis-surface-card relative p-4 text-slate-900 shadow-sm sm:p-6 dark:text-white dark:shadow-xl">
        {bestBySlot.crest && (
          <img
            src={bestBySlot.crest.crest}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-5 w-5 opacity-25"
          />
        )}
        {renderArenaRingHeader(false)}

        <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
          {/* Card Conceito P1 */}
          <div
            className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3 transition-all sm:p-4 ${
              openConceptPicker === "p1"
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
              {c1Leading && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                  👑
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => openConceptPopup(c1, "purple", e.currentTarget)}
              title={s.tapForDetails}
              className="group mt-3 flex flex-col items-center gap-2 rounded-2xl p-2 text-center transition-colors hover:bg-purple-50/80 active:scale-[0.98] dark:hover:bg-slate-800/60"
            >
              <ConceptAvatar conceptId={c1.id} size="xl" />
              <div className="min-w-0">
                <p className="font-display tier-foil-title truncate text-sm sm:text-lg">
                  {c1.shortName}
                </p>
                <p className="text-[10px] font-bold text-[#6129E0] dark:text-purple-300">
                  {c1.roleLabel}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {c1.oneLiner}
                </p>
              </div>
            </button>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => openConceptPopup(c1, "purple", e.currentTarget)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-purple-100 hover:text-[#6129E0] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <FileText className="h-3 w-3" />
                <span>{s.openFighterCard}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setOpenConceptPicker("p1");
                }}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#6129E0]/15 px-2.5 py-1.5 text-[11px] font-extrabold text-[#6129E0] transition-colors hover:bg-[#6129E0]/25 dark:bg-[#6129E0]/30 dark:text-purple-300"
              >
                <span>{s.swap}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Emblema VS Central */}
          <div className="tier-vs-badge pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFA300] font-display text-xs font-black text-slate-950 shadow-lg ring-4 ring-white/80 sm:h-14 sm:w-14 sm:text-base dark:border-[#0F172A] dark:ring-slate-900/90">
            VS
          </div>

          {/* Card Conceito P2 */}
          <div
            className={`camis-subcard flex flex-col justify-between rounded-2xl border-2 p-3 transition-all sm:p-4 ${
              openConceptPicker === "p2"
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
              {c2Leading && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                  👑
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => openConceptPopup(c2, "blue", e.currentTarget)}
              title={s.tapForDetails}
              className="group mt-3 flex flex-col items-center gap-2 rounded-2xl p-2 text-center transition-colors hover:bg-[#F0FAFE]/80 active:scale-[0.98] dark:hover:bg-slate-800/60"
            >
              <ConceptAvatar conceptId={c2.id} size="xl" />
              <div className="min-w-0">
                <p className="font-display tier-foil-title truncate text-sm sm:text-lg">
                  {c2.shortName}
                </p>
                <p className="text-[10px] font-bold text-[#0082B8] dark:text-sky-300">
                  {c2.roleLabel}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {c2.oneLiner}
                </p>
              </div>
            </button>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => openConceptPopup(c2, "blue", e.currentTarget)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-slate-100 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-sky-100 hover:text-[#036994] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <FileText className="h-3 w-3" />
                <span>{s.openFighterCard}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setOpenConceptPicker("p2");
                }}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#00A1E0]/15 px-2.5 py-1.5 text-[11px] font-extrabold text-[#0082B8] transition-colors hover:bg-[#00A1E0]/25 dark:bg-[#00A1E0]/20 dark:text-sky-300"
              >
                <span>{s.swap}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Placar de Atributos Frente a Frente + Cabo de Guerra + Rounds Clicáveis */}
        <div className="mt-5 space-y-2.5 rounded-2xl bg-white/90 p-3.5 ring-1 ring-slate-200/80 sm:p-4 dark:bg-slate-950/55 dark:ring-slate-800">
          {renderPowerClashBar(c1Total, c2Total, "#6129E0", "#00A1E0")}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
            <VictoryCrown
              wins={conceptWins.p1Wins}
              isLeading={c1Leading}
              align="left"
            />
            <div className="text-center">
              <span className="font-display tier-foil-title block text-xs">
                {s.headToHead}
              </span>
              <span className="block text-[9px] font-bold normal-case text-slate-400 dark:text-slate-500">
                {s.tapRoundHint}
              </span>
            </div>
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
              <button
                key={row.key}
                type="button"
                onClick={(e) => {
                  playTapSfx();
                  registerDeepRead(`round:concepts:${row.key}`, e.currentTarget);
                  setActiveRoundKey(row.key);
                }}
                className="block w-full space-y-1 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-slate-100/80 active:scale-[0.99] dark:hover:bg-slate-900/70"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={`flex items-center gap-1 ${
                      w1
                        ? "text-[#6129E0] dark:text-purple-300"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {w1 && <Crown className="h-3 w-3 text-[#FFA300]" />}
                    {v1}/5
                  </span>
                  <span className="text-[11px] text-slate-800 underline decoration-dotted decoration-slate-300 underline-offset-4 dark:text-slate-200 dark:decoration-slate-700">
                    {s[row.labelKey] as string}
                  </span>
                  <span
                    className={`flex items-center gap-1 ${
                      w2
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
              </button>
            );
          })}
        </div>

        {/* 2 Mini-Cards Clicáveis de Resumo (abrem Ficha Completa) */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={(e) => openConceptPopup(c1, "purple", e.currentTarget)}
            className="camis-subcard flex items-center justify-between gap-2 rounded-2xl bg-white/90 p-3 text-left ring-1 ring-slate-200/80 transition-colors hover:ring-[#6129E0] dark:bg-slate-950/45 dark:ring-slate-800"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {c1.useTags.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-[#6129E0] dark:bg-[#6129E0]/25 dark:text-purple-200"
                >
                  ✅ {t}
                </span>
              ))}
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {fmt(s.moreTags, {
                n: c1.useTags.length + c1.avoidTags.length,
              })}
            </span>
          </button>

          <button
            type="button"
            onClick={(e) => openConceptPopup(c2, "blue", e.currentTarget)}
            className="camis-subcard flex items-center justify-between gap-2 rounded-2xl bg-white/90 p-3 text-left ring-1 ring-slate-200/80 transition-colors hover:ring-[#00A1E0] dark:bg-slate-950/45 dark:ring-slate-800"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {c2.useTags.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#00A1E0]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#036994] dark:bg-[#00A1E0]/20 dark:text-sky-200"
                >
                  ✅ {t}
                </span>
              ))}
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {fmt(s.moreTags, {
                n: c2.useTags.length + c2.avoidTags.length,
              })}
            </span>
          </button>
        </div>
      </div>

      {/* Popup Character Select (Trocar Conceito) */}
      <ArenaPopupModal
        open={openConceptPicker !== null}
        onClose={() => setOpenConceptPicker(null)}
        title={
          openConceptPicker === "p1" ? s.chooseConceptP1 : s.chooseConceptP2
        }
        badge={s.arenaBadgeConcepts}
        accentColor={openConceptPicker === "p1" ? "purple" : "blue"}
        closeLabel={s.close}
      >
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {locConcepts.map((c) => {
            const isCurrent =
              (openConceptPicker === "p1" && c.id === p1ConceptId) ||
              (openConceptPicker === "p2" && c.id === p2ConceptId);
            const pts = sumConceptMetrics(c.metrics);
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
                className={`camis-subcard flex items-center justify-between gap-2 rounded-2xl border-2 p-3 text-left transition-all active:scale-95 ${
                  isCurrent
                    ? openConceptPicker === "p1"
                      ? "border-[#6129E0] bg-purple-50 dark:bg-[#6129E0]/20"
                      : "border-[#00A1E0] bg-[#F0FAFE] dark:bg-[#00A1E0]/20"
                    : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-slate-500"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ConceptAvatar conceptId={c.id} size="sm" />
                  <div className="min-w-0">
                    <span className="block truncate text-[9px] font-extrabold uppercase text-[#6129E0] dark:text-purple-300">
                      {c.shortTag}
                    </span>
                    <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                      {c.shortName}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-extrabold tabular-nums text-slate-500 dark:text-slate-400">
                  {pts}/25 {s.ptsSuffix}
                </span>
              </button>
            );
          })}
        </div>
      </ArenaPopupModal>

      {/* Popup Raio-X do Round (Conceitos) */}
      <ArenaPopupModal
        open={Boolean(activeConceptRound)}
        onClose={() => setActiveRoundKey(null)}
        title={
          activeConceptRound
            ? (s[activeConceptRound.labelKey] as string)
            : ""
        }
        badge={s.roundModalBadge}
        accentColor="purple"
        closeLabel={s.close}
      >
        {activeConceptRound && (
          <RoundBreakdownModalContent
            mode="concepts"
            statKey={activeConceptRound.key}
            statLabel={s[activeConceptRound.labelKey] as string}
            statDescription={s.statDescriptions[activeConceptRound.key] ?? ""}
            p1={c1}
            p2={c2}
            v1={c1.metrics[activeConceptRound.key]}
            v2={c2.metrics[activeConceptRound.key]}
            onOpenP1={() => {
              setActiveRoundKey(null);
              openConceptPopup(c1, "purple");
            }}
            onOpenP2={() => {
              setActiveRoundKey(null);
              openConceptPopup(c2, "blue");
            }}
          />
        )}
      </ArenaPopupModal>

      {/* Popup Ficha do Conceito */}
      <ArenaPopupModal
        open={Boolean(modalFighterConcept)}
        onClose={() => setModalFighterConcept(null)}
        title={modalFighterConcept?.spec.name ?? ""}
        badge={modalFighterConcept?.spec.shortTag}
        accentColor={modalFighterConcept?.accent ?? "purple"}
        closeLabel={s.close}
      >
        {modalFighterConcept && (
          <ConceptSpecModalContent concept={modalFighterConcept.spec} />
        )}
      </ArenaPopupModal>

      {/* Popup Veredito da Luta (Conceitos) */}
      <ArenaPopupModal
        open={verdictModalOpen && Boolean(matchedCuratedDuel)}
        onClose={() => setVerdictModalOpen(false)}
        title={matchedCuratedDuel?.h1 ?? ""}
        badge={s.arenaBadgeConcepts}
        accentColor="purple"
        closeLabel={s.close}
      >
        {matchedCuratedDuel && (
          <DuelVerdictModalContent
            duel={matchedCuratedDuel}
            p1={c1}
            p2={c2}
            showFullPageLink={showAnalysisLink}
            onNavigate={() => setVerdictModalOpen(false)}
          />
        )}
      </ArenaPopupModal>
    </section>
  );
}
