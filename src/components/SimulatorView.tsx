"use client";

import React, { useMemo, useState } from "react";
import { FlaskConical, Sparkles, Zap } from "lucide-react";
import { getModelById } from "@/data/modelsData";

interface SimulatorViewProps {
  onRunSimulation: () => void;
}

export function SimulatorView({ onRunSimulation }: SimulatorViewProps) {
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
    let antigravityEffort = "Orchestrator (Neon + Hydrogen)";
    let architectureTip =
      "Para uso diário em desenvolvimento de software, Claude Sonnet e Gemini Flash (API) ou o modo Orchestrator no Google Antigravity entregam o melhor equilíbrio entre velocidade, qualidade e custo.";
    let winnerBadge = "Empate Estratégico (Escolha por Ecossistema)";

    if (complexity === 3 || priority === "quality") {
      claudeId = "claude-opus";
      geminiId = "gemini-pro";
      antigravityId = contextNeed === "huge" ? "gemini-4-carbon" : "gemini-4-neon";
      antigravityEffort =
        contextNeed === "huge"
          ? "Gemini 4 Carbon (High) ou Orchestrator (Carbon)"
          : "Gemini 4 Neon (Extra / xhigh) ou Argon (High)";
      winnerBadge =
        contextNeed === "huge" || multimodal === "video-audio"
          ? "Vantagem Gemini Pro / Carbon (Contexto & Multimodal)"
          : "Empate Elite (Opus / Pro / Carbon & Neon Extra)";
      architectureTip =
        "Problemas arquiteturais críticos justificam Claude Opus ou Gemini Pro via API — e dentro do Antigravity, Gemini 4 Carbon (High), Argon (High) ou Neon com nível Extra (xhigh).";
    } else if (complexity === 1 && priority === "cost" && multimodal === "text") {
      claudeId = "claude-haiku";
      geminiId = "gemini-flash-lite";
      antigravityId = "gemini-4-hydrogen";
      antigravityEffort = "Gemini 4 Hydrogen (Low) ou Gemini 3.8 Flash";
      winnerBadge = "Foco Máximo em Economia & Velocidade";
      architectureTip =
        "Via API, Gemini Flash-Lite e Claude Haiku minimizam custos em alto volume. No Antigravity, Gemini 4 Hydrogen (Low) executa edições e scripts rápidos sem gastar cota pesada.";
    } else if (multimodal === "video-audio" || contextNeed === "huge") {
      claudeId = complexity === 2 ? "claude-sonnet" : "claude-haiku";
      geminiId = "gemini-flash";
      antigravityId = "gemini-4-neon";
      antigravityEffort = "Gemini 4 Neon (Medium/High) ou Orchestrator";
      winnerBadge = "Vantagem Gemini (Multimodal Nativo & Contexto)";
      architectureTip =
        "Quando o fluxo envolve vídeo, áudio ou centenas de milhares de tokens juntos, Gemini Flash/Pro e Gemini 4 Neon/Orchestrator no Antigravity levam vantagem nativa.";
    }

    const visualNote =
      multimodal === "image"
        ? " Dica Antigravity: para gerar mockups de UI ou diagramas, o agente aciona automaticamente o Nano Banana 2."
        : "";

    return {
      claude: getModelById(claudeId)!,
      gemini: getModelById(geminiId)!,
      antigravity: getModelById(antigravityId)!,
      antigravityEffort,
      architectureTip: `${architectureTip}${visualNote}`,
      winnerBadge,
    };
  }, [complexity, contextNeed, multimodal, priority]);

  const handleTouchControl = (fn: () => void) => {
    fn();
    onRunSimulation();
  };

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg text-slate-900 sm:text-xl dark:text-white">
              Simulador: Qual Modelo Usar?
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Ajuste os parâmetros do seu projeto e veja em tempo real qual modelo{" "}
              <strong>Claude</strong> e qual modelo <strong>Gemini</strong> se encaixam melhor.
            </p>
          </div>
        </div>

        {/* Controles Interativos Mobile-First */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 1. Complexidade */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Complexidade Lógica da Tarefa
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: 1 as const, label: "Simples", sub: "Logs / Tags" },
                { v: 2 as const, label: "Média", sub: "Features / Testes" },
                { v: 3 as const, label: "Crítica", sub: "Arquitetura" },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => handleTouchControl(() => setComplexity(item.v))}
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    complexity === item.v
                      ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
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
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Prioridade do Projeto
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "cost" as const, label: "Economia", sub: "Alto volume" },
                { v: "balanced" as const, label: "Equilíbrio", sub: "Uso diário" },
                { v: "quality" as const, label: "Qualidade", sub: "Zero erro" },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => handleTouchControl(() => setPriority(item.v))}
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    priority === item.v
                      ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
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
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              3. Tamanho do Contexto de Entrada
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "short" as const, label: "Curto", sub: "1 arquivo" },
                { v: "medium" as const, label: "Médio", sub: "Módulo / PR" },
                { v: "huge" as const, label: "Gigante", sub: "Monorepo / Docs" },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => handleTouchControl(() => setContextNeed(item.v))}
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    contextNeed === item.v
                      ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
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
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              4. Formato dos Dados
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { v: "text" as const, label: "Código/Texto", sub: "Padrão dev" },
                { v: "image" as const, label: "Print/UI", sub: "Screenshots" },
                { v: "video-audio" as const, label: "Vídeo/Áudio", sub: "Multimodal" },
              ].map((item) => (
                <button
                  key={item.v}
                  type="button"
                  onClick={() => handleTouchControl(() => setMultimodal(item.v))}
                  className={`min-h-[54px] rounded-2xl p-2 text-center transition-all active:scale-95 ${
                    multimodal === item.v
                      ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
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
      <div className="space-y-4 rounded-3xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-50 via-white to-amber-50/40 p-5 shadow-md sm:p-6 dark:border-sky-500/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-extrabold text-white dark:bg-sky-500 dark:text-slate-950">
            <Sparkles className="h-3.5 w-3.5" />
            {recommendation.winnerBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card Claude Recomendado */}
          <div className="rounded-2xl border border-amber-300 bg-white p-4 shadow-xs dark:border-amber-800/60 dark:bg-slate-950/70">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
              Opção Anthropic (Claude)
            </span>
            <h2 className="font-display mt-2 text-base text-slate-900 dark:text-white">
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
          <div className="rounded-2xl border border-blue-300 bg-white p-4 shadow-xs dark:border-sky-800/60 dark:bg-slate-950/70">
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-blue-800 dark:bg-sky-900/60 dark:text-sky-300">
              Opção Gemini (API / Série 3)
            </span>
            <h2 className="font-display mt-2 text-base text-slate-900 dark:text-white">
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
          <div className="rounded-2xl border-2 border-sky-400 bg-sky-50/50 p-4 shadow-xs dark:border-sky-600 dark:bg-sky-950/30">
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white dark:bg-sky-400 dark:text-slate-950">
              🚀 No Google Antigravity
            </span>
            <h2 className="font-display mt-2 text-base text-slate-900 dark:text-white">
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
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
          <p>
            <strong>Parecer de Arquitetura:</strong> {recommendation.architectureTip}
          </p>
        </div>
      </div>
    </section>
  );
}
