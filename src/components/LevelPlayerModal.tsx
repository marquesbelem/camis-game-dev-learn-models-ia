"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { LevelSpec, ModelRouterOption } from "@/types/game";
import { AI_CONCEPTS } from "@/data/conceptsData";

interface LevelPlayerModalProps {
  level: LevelSpec;
  alreadyCompletedStars?: 1 | 2 | 3;
  hasNextLevel: boolean;
  onClose: () => void;
  onComplete: (levelId: string, starsEarned: 1 | 2 | 3, xpReward: number) => void;
  onNextLevel: () => void;
}

export function LevelPlayerModal({
  level,
  alreadyCompletedStars,
  hasNextLevel,
  onClose,
  onComplete,
  onNextLevel,
}: LevelPlayerModalProps) {
  const [showTheory, setShowTheory] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ModelRouterOption | null>(null);

  // Estado do Pipeline Builder (estilo Lightbot)
  const [pipelineQueue, setPipelineQueue] = useState<string[]>([]);
  const [pipelineFeedback, setPipelineFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [activeRunningStep, setActiveRunningStep] = useState<number | null>(null);

  // Estado de Vitória
  const [earnedStars, setEarnedStars] = useState<1 | 2 | 3 | null>(null);

  useEffect(() => {
    setShowTheory(false);
    setAttempts(0);
    setSelectedOption(null);
    setPipelineQueue([]);
    setPipelineFeedback(null);
    setActiveRunningStep(null);
    setEarnedStars(null);
  }, [level.id]);

  const fireVictory = (stars: 1 | 2 | 3) => {
    setEarnedStars(stars);
    onComplete(level.id, stars, level.xpReward);
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#00A1E0", "#FFA300", "#6129E0"],
      });
    } catch {
      // Ignora em ambientes sem canvas
    }
  };

  const handleChooseOption = (option: ModelRouterOption) => {
    if (earnedStars) return;
    setSelectedOption(option);
    if (option.isOptimal) {
      const stars: 1 | 2 | 3 = attempts === 0 ? 3 : attempts === 1 ? 2 : 1;
      fireVictory(stars);
    } else {
      setAttempts((prev) => prev + 1);
    }
  };

  const handleTogglePipelineBlock = (blockId: string) => {
    if (earnedStars || activeRunningStep !== null) return;
    setPipelineFeedback(null);
    setPipelineQueue((prev) =>
      prev.includes(blockId)
        ? prev.filter((id) => id !== blockId)
        : [...prev, blockId]
    );
  };

  const handleRunPipeline = async () => {
    if (
      !level.correctPipelineOrder ||
      pipelineQueue.length !== level.correctPipelineOrder.length ||
      activeRunningStep !== null
    ) {
      return;
    }

    // Animação passo a passo estilo Lightbot
    for (let i = 0; i < pipelineQueue.length; i++) {
      setActiveRunningStep(i);
      await new Promise((r) => setTimeout(r, 320));
    }
    setActiveRunningStep(null);

    const isExact = pipelineQueue.every(
      (id, idx) => id === level.correctPipelineOrder?.[idx]
    );

    if (isExact) {
      const stars: 1 | 2 | 3 = attempts === 0 ? 3 : attempts === 1 ? 2 : 1;
      setPipelineFeedback({
        ok: true,
        message: level.pipelineSuccessFeedback ?? "Pipeline executado perfeitamente!",
      });
      fireVictory(stars);
    } else {
      setAttempts((prev) => prev + 1);
      setPipelineFeedback({
        ok: false,
        message:
          "A ordem do fluxo gerou um erro lógico! Dica: consulte o botão 'Ver Conceito' acima e ajuste a sequência dos blocos.",
      });
    }
  };

  const relatedConceptObjects = AI_CONCEPTS.filter((c) =>
    level.relatedConcepts.includes(c.id)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-2 backdrop-blur-sm sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12 }}
        className="mx-auto my-2 max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Top Bar da Missão */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-950/50">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Mapa
          </button>

          <div className="flex items-center gap-2">
            {alreadyCompletedStars && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Modo Revisão ({alreadyCompletedStars}★ salvas)
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowTheory((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700 ring-1 ring-blue-200 transition-colors hover:bg-blue-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {showTheory ? "Ocultar Conceito" : "Ver Conceito"}
            </button>
          </div>
        </div>

        <div className="space-y-5 p-4 sm:p-6">
          {/* Título da Missão */}
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              Missão {level.order} • +{level.xpReward} XP
            </span>
            <h2 className="font-display mt-1 text-lg text-slate-900 sm:text-xl dark:text-slate-50">
              {level.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {level.subtitle}
            </p>
          </div>

          {/* Pílula de Conhecimento (Briefing sempre acessível) */}
          <div className="rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
            <div className="flex items-start gap-2.5">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
              <div className="space-y-1.5 text-sm">
                <p className="font-extrabold text-slate-900 dark:text-slate-100">
                  {level.briefing.pillTitle}
                </p>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                  {level.briefing.explanation}
                </p>
                <p className="rounded-xl bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-800 dark:bg-slate-900/80 dark:text-sky-300">
                  💡 Dica-chave: {level.briefing.keyTip}
                </p>
              </div>
            </div>
          </div>

          {/* Drawer opcional com o conceito completo */}
          <AnimatePresence>
            {showTheory && relatedConceptObjects.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                  {relatedConceptObjects.map((concept) => (
                    <div key={concept.id} className="space-y-1.5 text-xs sm:text-sm">
                      <p className="font-extrabold text-slate-900 dark:text-white">
                        📖 {concept.title}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300">
                        {concept.resumoSimples}
                      </p>
                      <p className="text-slate-700 dark:text-slate-200">
                        <strong>Analogia:</strong> {concept.analogiaDev}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cenário do Desafio */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Cpu className="h-4 w-4 text-blue-600 dark:text-sky-400" />
              Cenário Real: {level.scenario.contextTitle}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {level.scenario.contextDescription}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {level.scenario.constraints.map((c) => (
                <span
                  key={c.label}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <strong className="text-slate-900 dark:text-white">{c.label}:</strong>{" "}
                  {c.value}
                </span>
              ))}
            </div>
          </div>

          {/* MECÂNICA 1: MODEL ROUTER / DUEL CHOICE */}
          {(level.type === "model-router" || level.type === "duel-choice") &&
            level.options && (
              <div className="space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Escolha a melhor decisão técnica:
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {level.options.map((opt) => {
                    const isPicked = selectedOption?.id === opt.id;
                    const familyStyle =
                      opt.familyTag === "claude"
                        ? "border-amber-200 hover:border-amber-400 dark:border-amber-900/50"
                        : opt.familyTag === "gemini"
                        ? "border-blue-200 hover:border-blue-400 dark:border-sky-800"
                        : "border-slate-200 hover:border-blue-400 dark:border-slate-700";

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleChooseOption(opt)}
                        className={`flex min-h-[56px] flex-col gap-1 rounded-2xl border p-4 text-left transition-all active:scale-[0.99] ${
                          isPicked && opt.isOptimal
                            ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/30 dark:bg-emerald-950/40"
                            : isPicked && !opt.isOptimal
                            ? "border-rose-400 bg-rose-50 ring-2 ring-rose-400/30 dark:bg-rose-950/30"
                            : `bg-white dark:bg-slate-900 ${familyStyle}`
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-slate-900 dark:text-slate-50">
                            {opt.label}
                          </span>
                          {opt.familyTag && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                                opt.familyTag === "claude"
                                  ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
                                  : opt.familyTag === "gemini"
                                  ? "bg-blue-100 text-blue-800 dark:bg-sky-900/50 dark:text-sky-300"
                                  : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {opt.familyTag === "claude"
                                ? "Claude"
                                : opt.familyTag === "gemini"
                                ? "Gemini"
                                : opt.familyTag === "hybrid"
                                ? "Multi-Modelo"
                                : "Conceito"}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          {opt.sublabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Painel de Telemetria ao Vivo após escolher */}
                {selectedOption && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl border p-4 ${
                      selectedOption.isOptimal
                        ? "border-emerald-300 bg-emerald-50/80 dark:border-emerald-800 dark:bg-emerald-950/30"
                        : "border-rose-300 bg-rose-50/80 dark:border-rose-800 dark:bg-rose-950/30"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {selectedOption.isOptimal ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                      <div className="space-y-2">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {selectedOption.feedback}
                        </p>
                        <div className="grid grid-cols-2 gap-2 pt-1 text-xs sm:grid-cols-4">
                          <div className="rounded-xl bg-white/80 p-2 dark:bg-slate-900/80">
                            <span className="block text-[10px] font-bold uppercase text-slate-400">
                              Velocidade
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {selectedOption.telemetry.velocidade}
                            </span>
                          </div>
                          <div className="rounded-xl bg-white/80 p-2 dark:bg-slate-900/80">
                            <span className="block text-[10px] font-bold uppercase text-slate-400">
                              Custo
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {selectedOption.telemetry.custo}
                            </span>
                          </div>
                          <div className="rounded-xl bg-white/80 p-2 dark:bg-slate-900/80">
                            <span className="block text-[10px] font-bold uppercase text-slate-400">
                              Qualidade
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {selectedOption.telemetry.qualidadeTecnica}
                            </span>
                          </div>
                          <div className="rounded-xl bg-white/80 p-2 dark:bg-slate-900/80">
                            <span className="block text-[10px] font-bold uppercase text-slate-400">
                              Contexto
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {selectedOption.telemetry.contexto}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

          {/* MECÂNICA 2: PIPELINE BUILDER (ESTILO LIGHTBOT) */}
          {level.type === "pipeline-builder" && level.pipelineBlocks && (
            <div className="space-y-4">
              {/* Slots da Fila de Execução */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Sua Sequência de Execução ({pipelineQueue.length}/
                    {level.correctPipelineOrder?.length ?? 4})
                  </span>
                  {pipelineQueue.length > 0 && !earnedStars && (
                    <button
                      type="button"
                      onClick={() => {
                        setPipelineQueue([]);
                        setPipelineFeedback(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:text-rose-600 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
                    >
                      <Trash2 className="h-3 w-3" />
                      Limpar
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(level.correctPipelineOrder ?? []).map((_, slotIdx) => {
                    const blockId = pipelineQueue[slotIdx];
                    const block = level.pipelineBlocks?.find((b) => b.id === blockId);
                    const isRunningHere = activeRunningStep === slotIdx;

                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        onClick={() => block && handleTogglePipelineBlock(block.id)}
                        disabled={!block || Boolean(earnedStars)}
                        className={`flex min-h-[56px] items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                          isRunningHere
                            ? "border-sky-400 bg-blue-600 text-white shadow-md ring-4 ring-sky-400/30"
                            : block
                            ? "border-blue-300 bg-white hover:border-rose-300 dark:border-sky-700 dark:bg-slate-900"
                            : "border-dashed border-slate-300 bg-slate-100/60 dark:border-slate-700 dark:bg-slate-900/40"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isRunningHere
                              ? "bg-white text-blue-700"
                              : block
                              ? "bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950"
                              : "bg-slate-200 text-slate-500 dark:bg-slate-800"
                          }`}
                        >
                          {slotIdx + 1}
                        </span>
                        {block ? (
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-extrabold">
                              {block.icon} {block.label}
                            </p>
                            <p
                              className={`truncate text-[11px] ${
                                isRunningHere
                                  ? "text-blue-100"
                                  : "text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              Toque para remover
                            </p>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-slate-400">
                            Toque em um bloco abaixo...
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Paleta de Blocos */}
              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Blocos Disponíveis (toque para adicionar):
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {level.pipelineBlocks.map((block) => {
                    const isUsed = pipelineQueue.includes(block.id);
                    return (
                      <button
                        key={block.id}
                        type="button"
                        onClick={() => handleTogglePipelineBlock(block.id)}
                        disabled={Boolean(earnedStars)}
                        className={`flex min-h-[54px] items-start gap-2.5 rounded-2xl border p-3 text-left transition-all active:scale-95 ${
                          isUsed
                            ? "border-blue-500 bg-blue-50/70 opacity-60 dark:border-sky-600 dark:bg-sky-950/30"
                            : "border-slate-200 bg-white hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900"
                        }`}
                      >
                        <span className="text-lg">{block.icon}</span>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                            {block.label}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {block.role}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Botão Executar Pipeline */}
              {!earnedStars && (
                <button
                  type="button"
                  onClick={handleRunPipeline}
                  disabled={
                    pipelineQueue.length !== (level.correctPipelineOrder?.length ?? 4) ||
                    activeRunningStep !== null
                  }
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Play className="h-4 w-4 fill-current" />
                  {activeRunningStep !== null
                    ? "Executando Pipeline..."
                    : "▶ Executar Pipeline"}
                </button>
              )}

              {pipelineFeedback && (
                <div
                  className={`rounded-2xl border p-4 text-sm font-bold ${
                    pipelineFeedback.ok
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                  }`}
                >
                  {pipelineFeedback.message}
                </div>
              )}
            </div>
          )}

          {/* TELA DE VITÓRIA & TAKEAWAY */}
          {earnedStars && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4 rounded-3xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 to-blue-50 p-5 dark:border-emerald-700 dark:from-emerald-950/50 dark:to-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-amber-500" />
                  <h3 className="font-display text-lg text-slate-900 dark:text-white">
                    Missão Concluída!
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-6 w-6 ${
                        s <= earnedStars
                          ? "fill-amber-400 text-amber-500"
                          : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white/90 p-4 text-sm text-slate-800 shadow-xs dark:bg-slate-950/70 dark:text-slate-200">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  Resumo para levar para a vida real:
                </p>
                <p className="mt-1 leading-relaxed font-medium">{level.takeaway}</p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEarnedStars(null);
                    setSelectedOption(null);
                    setPipelineQueue([]);
                    setPipelineFeedback(null);
                    setAttempts(0);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Rever Desafio
                </button>
                {hasNextLevel ? (
                  <button
                    type="button"
                    onClick={onNextLevel}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-blue-600 px-6 py-2 text-sm font-extrabold text-white shadow-md hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    Próxima Missão →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-600 px-6 py-2 text-sm font-extrabold text-white shadow-md hover:bg-emerald-700"
                  >
                    Concluir Trilha!
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
