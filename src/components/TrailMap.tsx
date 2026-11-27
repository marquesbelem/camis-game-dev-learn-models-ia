"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, Play, RotateCcw, ShieldCheck, Star } from "lucide-react";
import { LEVELS_DATA, WORLDS_DATA } from "@/data/levelsData";
import { LevelSpec, PlayerProgress } from "@/types/game";

interface TrailMapProps {
  progress: PlayerProgress;
  onSelectLevel: (level: LevelSpec) => void;
}

export function TrailMap({ progress, onSelectLevel }: TrailMapProps) {
  const completedCount = Object.keys(progress.completedLevels).length;
  const percentDone = Math.round((completedCount / LEVELS_DATA.length) * 100);

  // Determina qual é a próxima fase não concluída para destacar
  const nextPendingLevel = LEVELS_DATA.find(
    (level) => !progress.completedLevels[level.id]
  );

  return (
    <section className="space-y-6">
      {/* Banner Introdutório Mobile-First */}
      <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#00A1E0] via-[#0082B8] to-[#0F172A] p-5 text-white shadow-lg shadow-[#00A1E0]/20 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/brand/logo-branco-azul.png"
                alt="Camis GameDev"
                className="h-9 w-auto object-contain sm:h-11"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-sky-100 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" />
                100% Gratuito • Revisão livre sem perder progresso
              </span>
            </div>
            <h1 className="font-display text-xl tracking-wide sm:text-2xl">
              Trilha de Engenharia de IA
            </h1>
            <p className="max-w-xl text-sm text-blue-50">
              Aprenda na prática quando usar <strong>Claude (Haiku, Sonnet, Opus)</strong> vs.{" "}
              <strong>Gemini (Antigravity Gemini 4, Flash, Pro)</strong>, além de ML, PLN, LLMs, RAG e Agentes.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 rounded-2xl bg-white/10 p-4 backdrop-blur-md sm:items-end">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-100">
              Progresso Geral
            </span>
            <span className="font-display text-2xl">
              {completedCount}/{LEVELS_DATA.length}
            </span>
            <div className="h-2 w-36 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#FFA300] transition-all duration-500"
                style={{ width: `${percentDone}%` }}
              />
            </div>
          </div>
        </div>

        {nextPendingLevel && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectLevel(nextPendingLevel)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFA300] px-6 py-3 text-sm font-extrabold text-slate-950 shadow-md transition-transform hover:bg-[#FFB52E] active:scale-95"
            >
              <Play className="h-4 w-4 fill-slate-950" />
              Continuar: Missão {nextPendingLevel.order}
            </button>
            <span className="text-xs font-medium text-blue-50">
              {nextPendingLevel.title}
            </span>
          </div>
        )}
      </div>

      {/* Lista dos 4 Mundos */}
      <div className="space-y-6">
        {WORLDS_DATA.map((world) => {
          const worldLevels = LEVELS_DATA.filter((l) => l.worldId === world.id);
          const worldCompleted = worldLevels.filter(
            (l) => Boolean(progress.completedLevels[l.id])
          ).length;

          return (
            <div
              key={world.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:bg-sky-950/60 dark:text-sky-300">
                    {world.accentLabel}
                  </span>
                  <h2 className="font-display mt-1.5 text-base text-slate-900 sm:text-lg dark:text-slate-50">
                    {world.title}
                  </h2>
                  <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                    {world.description}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {worldCompleted}/{worldLevels.length} concluídas
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {worldLevels.map((level) => {
                  const done = progress.completedLevels[level.id];
                  const isNext = nextPendingLevel?.id === level.id;
                  const previousLevel = LEVELS_DATA.find(
                    (l) => l.order === level.order - 1
                  );
                  const isUnlocked =
                    level.order === 1 ||
                    Boolean(done) ||
                    isNext ||
                    Boolean(previousLevel && progress.completedLevels[previousLevel.id]);

                  const typeBadge =
                    level.type === "pipeline-builder"
                      ? "Pipeline Lightbot"
                      : level.type === "model-router"
                      ? "Roteador Froggy"
                      : "Duelo Arquitetural";

                  return (
                    <motion.button
                      key={level.id}
                      type="button"
                      whileTap={isUnlocked ? { scale: 0.97 } : undefined}
                      onClick={() => isUnlocked && onSelectLevel(level)}
                      disabled={!isUnlocked}
                      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        done
                          ? "border-emerald-200 bg-emerald-50/50 hover:border-emerald-300 hover:shadow-md dark:border-emerald-900/50 dark:bg-emerald-950/20"
                          : isUnlocked
                          ? "border-blue-200 bg-blue-50/40 ring-2 ring-blue-500/20 hover:border-blue-400 hover:shadow-md dark:border-sky-800 dark:bg-slate-800/70"
                          : "cursor-not-allowed border-slate-200 bg-slate-50 opacity-65 dark:border-slate-800 dark:bg-slate-950/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex h-7 items-center rounded-full px-2.5 text-[11px] font-extrabold ${
                              done
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                                : isUnlocked
                                ? "bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950"
                                : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                            }`}
                          >
                            Missão {level.order}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {typeBadge}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-slate-100">
                          {level.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          {level.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3 dark:border-slate-700/50">
                        {done ? (
                          <>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`h-4 w-4 ${
                                    s <= done.stars
                                      ? "fill-amber-400 text-amber-500"
                                      : "text-slate-300 dark:text-slate-700"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-300">
                              <RotateCcw className="h-3 w-3" />
                              Rever
                            </span>
                          </>
                        ) : isUnlocked ? (
                          <>
                            <span className="text-xs font-bold text-blue-600 dark:text-sky-400">
                              +{level.xpReward} XP
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold text-white dark:bg-sky-500 dark:text-slate-950">
                              <Play className="h-3 w-3 fill-current" />
                              Jogar
                            </span>
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                            <Lock className="h-3.5 w-3.5" />
                            Conclua a Missão {level.order - 1}
                          </span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Nota visual de revisão segura */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
        <span>
          <strong>Modo Revisão Segura ativo:</strong> você pode clicar em <em>Rever</em> em qualquer
          missão concluída quantas vezes quiser. Suas estrelas máximas e seu XP nunca diminuem.
        </span>
      </div>
    </section>
  );
}
