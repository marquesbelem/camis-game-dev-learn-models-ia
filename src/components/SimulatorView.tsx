"use client";

import React, { useMemo, useState } from "react";
import { FlaskConical, Sparkles, Zap } from "lucide-react";
import { getModelById } from "@/data/modelsData";
import { useI18n } from "@/i18n/I18nProvider";
import { localizeModel } from "@/i18n/localize";
import { SIMULATOR_STRINGS } from "@/i18n/simulatorStrings";
import { useProgress } from "@/gamification/ProgressProvider";
import { playTapSfx } from "@/utils/soundEffects";

export function SimulatorView() {
  const { locale } = useI18n();
  const { registerSimulatorRun } = useProgress();
  const s = SIMULATOR_STRINGS[locale];
  const [complexity, setComplexity] = useState<1 | 2 | 3>(2);
  const [contextNeed, setContextNeed] = useState<"short" | "medium" | "huge">("medium");
  const [multimodal, setMultimodal] = useState<"text" | "image" | "video-audio">("text");
  const [priority, setPriority] = useState<"cost" | "balanced" | "quality">("balanced");

  const recommendation = useMemo(() => {
    let claudeId: "claude-haiku" | "claude-sonnet" | "claude-opus" = "claude-sonnet";
    let geminiId: "gemini-flash-lite" | "gemini-flash" | "gemini-pro" = "gemini-flash";
    let antigravityId:
      | "gemini-4-hydrogen"
      | "gemini-4-neon"
      | "gemini-4-carbon"
      | "gemini-4-argon"
      | "antigravity-orchestrator" = "antigravity-orchestrator";
    let antigravityEffort = s.effortDefault;
    let architectureTip = s.tipDefault;
    let winnerBadge = s.badgeDefault;

    if (complexity === 3 || priority === "quality") {
      claudeId = "claude-opus";
      geminiId = "gemini-pro";
      antigravityId = contextNeed === "huge" ? "gemini-4-carbon" : "gemini-4-neon";
      antigravityEffort =
        contextNeed === "huge" ? s.effortQualityHuge : s.effortQualityNormal;
      winnerBadge =
        contextNeed === "huge" || multimodal === "video-audio"
          ? s.badgeQualityGemini
          : s.badgeQualityElite;
      architectureTip = s.tipQuality;
    } else if (complexity === 1 && priority === "cost" && multimodal === "text") {
      claudeId = "claude-haiku";
      geminiId = "gemini-flash-lite";
      antigravityId = "gemini-4-hydrogen";
      antigravityEffort = s.effortCost;
      winnerBadge = s.badgeCost;
      architectureTip = s.tipCost;
    } else if (multimodal === "video-audio" || contextNeed === "huge") {
      claudeId = complexity === 2 ? "claude-sonnet" : "claude-haiku";
      geminiId = "gemini-flash";
      antigravityId = "gemini-4-neon";
      antigravityEffort = s.effortMultimodal;
      winnerBadge = s.badgeMultimodal;
      architectureTip = s.tipMultimodal;
    }

    const visualNote = multimodal === "image" ? s.visualNote : "";

    return {
      claude: localizeModel(getModelById(claudeId)!, locale),
      gemini: localizeModel(getModelById(geminiId)!, locale),
      antigravity: localizeModel(getModelById(antigravityId)!, locale),
      antigravityEffort,
      architectureTip: `${architectureTip}${visualNote}`,
      winnerBadge,
    };
  }, [complexity, contextNeed, multimodal, priority, locale, s]);

  const handleTouchControl = (
    fn: () => void,
    sig: string,
    el?: HTMLElement | null
  ) => {
    playTapSfx();
    fn();
    registerSimulatorRun(sig, el);
  };

  return (
    <section className="space-y-6">
      <div className="camis-surface-card p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E11D48] text-white dark:bg-rose-500 dark:text-white">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display tier-foil-title text-lg sm:text-xl">
              {s.title}
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              {s.subtitle.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
                part.startsWith("**") ? (
                  <strong key={i}>{part.slice(2, -2)}</strong>
                ) : (
                  <React.Fragment key={i}>{part}</React.Fragment>
                )
              )}
            </p>
          </div>
        </div>

        {/* Controles Interativos Mobile-First */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 1. Complexidade */}
          <div className="camis-subcard rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {s.q1}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: 1 as const, ...s.complexity.simple },
                { v: 2 as const, ...s.complexity.medium },
                { v: 3 as const, ...s.complexity.critical },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={(e) =>
                    handleTouchControl(
                      () => setComplexity(item.v),
                      `c:${item.v}|p:${priority}|ctx:${contextNeed}|m:${multimodal}`,
                      e.currentTarget
                    )
                  }
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    complexity === item.v
                      ? "bg-[#E11D48] text-white shadow-sm dark:bg-rose-500 dark:text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  }`}
                >
                  <span className="block text-xs font-extrabold">{item.label}</span>
                  <span className="block text-[10px] opacity-80">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Prioridade */}
          <div className="camis-subcard rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {s.q2}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "cost" as const, ...s.priority.cost },
                { v: "balanced" as const, ...s.priority.balanced },
                { v: "quality" as const, ...s.priority.quality },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={(e) =>
                    handleTouchControl(
                      () => setPriority(item.v),
                      `c:${complexity}|p:${item.v}|ctx:${contextNeed}|m:${multimodal}`,
                      e.currentTarget
                    )
                  }
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    priority === item.v
                      ? "bg-[#E11D48] text-white shadow-sm dark:bg-rose-500 dark:text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  }`}
                >
                  <span className="block text-xs font-extrabold">{item.label}</span>
                  <span className="block text-[10px] opacity-80">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Tamanho do Contexto */}
          <div className="camis-subcard rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {s.q3}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "short" as const, ...s.context.short },
                { v: "medium" as const, ...s.context.medium },
                { v: "huge" as const, ...s.context.huge },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={(e) =>
                    handleTouchControl(
                      () => setContextNeed(item.v),
                      `c:${complexity}|p:${priority}|ctx:${item.v}|m:${multimodal}`,
                      e.currentTarget
                    )
                  }
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    contextNeed === item.v
                      ? "bg-[#E11D48] text-white shadow-sm dark:bg-rose-500 dark:text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  }`}
                >
                  <span className="block text-xs font-extrabold">{item.label}</span>
                  <span className="block text-[10px] opacity-80">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Tipo de Mídia */}
          <div className="camis-subcard rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {s.q4}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "text" as const, ...s.media.text },
                { v: "image" as const, ...s.media.image },
                { v: "video-audio" as const, ...s.media.videoAudio },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={(e) =>
                    handleTouchControl(
                      () => setMultimodal(item.v),
                      `c:${complexity}|p:${priority}|ctx:${contextNeed}|m:${item.v}`,
                      e.currentTarget
                    )
                  }
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    multimodal === item.v
                      ? "bg-[#E11D48] text-white shadow-sm dark:bg-rose-500 dark:text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  }`}
                >
                  <span className="block text-xs font-extrabold">{item.label}</span>
                  <span className="block text-[10px] opacity-80">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resultado da Recomendação */}
      <div className="camis-surface-card space-y-4 p-5 shadow-md sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-3.5 py-1 text-xs font-extrabold text-white dark:bg-rose-500 dark:text-white">
            <Sparkles className="h-3.5 w-3.5" />
            {recommendation.winnerBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card Claude Recomendado */}
          <div className="camis-subcard rounded-2xl border border-amber-300 bg-white p-4 shadow-xs dark:border-amber-800/60 dark:bg-slate-950/70">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
              {s.optionAnthropic}
            </span>
            <h2 className="font-display tier-foil-title mt-2 text-base">
              {recommendation.claude.name}
            </h2>
            <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
              {recommendation.claude.tierLabel} • {recommendation.claude.costLabel}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {recommendation.claude.tagline}
            </p>
          </div>

          {/* Card Gemini API / Série 3 Recomendado */}
          <div className="camis-subcard rounded-2xl border border-blue-300 bg-white p-4 shadow-xs dark:border-sky-800/60 dark:bg-slate-950/70">
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-blue-800 dark:bg-sky-900/60 dark:text-sky-300">
              {s.optionGemini}
            </span>
            <h2 className="font-display tier-foil-title mt-2 text-base">
              {recommendation.gemini.name}
            </h2>
            <p className="text-xs font-bold text-blue-700 dark:text-sky-300">
              {recommendation.gemini.tierLabel} • {recommendation.gemini.costLabel}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {recommendation.gemini.tagline}
            </p>
          </div>

          {/* Card Google Antigravity */}
          <div className="camis-subcard rounded-2xl border-2 border-sky-400 bg-sky-50/50 p-4 shadow-xs dark:border-sky-600 dark:bg-sky-950/30">
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white dark:bg-sky-400 dark:text-slate-950">
              {s.optionAntigravity}
            </span>
            <h2 className="font-display tier-foil-title mt-2 text-base">
              {recommendation.antigravity.name}
            </h2>
            <p className="text-xs font-bold text-blue-700 dark:text-sky-300">
              {recommendation.antigravityEffort}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {recommendation.antigravity.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl bg-white/90 p-4 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900/80 dark:text-slate-300 dark:ring-slate-800">
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48] dark:text-rose-400" />
          <p>
            <strong>{s.architectureOpinion}</strong> {recommendation.architectureTip}
          </p>
        </div>
      </div>
    </section>
  );
}
