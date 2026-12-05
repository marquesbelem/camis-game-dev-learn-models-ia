"use client";

import React, { useCallback, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Dices,
  Flame,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  TIERS,
} from "@/gamification/gamificationConfig";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { EvolvingAvatar, MascotSvg } from "./EvolvingAvatar";

export function GamificationDeck() {
  const { locale } = useI18n();
  const p = useProgress();
  const [activeTab, setActiveTab] = useState<"arena" | "tiers">("arena");

  const ft = useCallback(
    (k: string, v?: Record<string, string | number>) =>
      formatGamificationText(locale, k, v),
    [locale]
  );

  const curTier = TIERS[p.tierIndex];
  const nextTier = TIERS[p.tierIndex + 1];

  const tierFloor = curTier.xp;
  const tierSpan = nextTier ? nextTier.xp - tierFloor : 250;
  const xpIntoTier = nextTier ? p.xp - tierFloor : (p.xp - tierFloor) % 250;
  const tierPct = Math.min(100, Math.round((xpIntoTier / tierSpan) * 100));
  const remainingToNext = nextTier
    ? Math.max(0, nextTier.xp - p.xp)
    : 250 - ((p.xp - tierFloor) % 250);

  const dailyPct = Math.min(100, Math.round((p.dailyXp / p.dailyGoal) * 100));

  const titleAch = p.bestBySlot.title;
  const crestAch = p.bestBySlot.crest;

  const buffSizePct = Math.min(
    40,
    p.tierIndex * 6 + Math.floor(p.dailyXp / 15) * 2
  );
  const buffPowerPct = Math.min(60, p.tierIndex * 10 + p.actions * 4);

  if (!p.deckOpen) return null;

  return (
    <section
      id="camis-rpg-deck"
      aria-label={ft("deckKicker")}
      className="relative z-10 mx-auto mt-4 w-full max-w-5xl scroll-mt-20 px-3 sm:px-6"
    >
      <div className="camis-hero-card shadow-sm">
        <div className="camis-aurora-strip" aria-hidden="true" />

        {crestAch && (
          <img
            src={crestAch.crest}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 h-6 w-6 opacity-25"
          />
        )}

        <div className="px-4 py-3 sm:px-5 sm:py-3.5">
          {/* Card Principal Enxuto: Avatar + Título Foil + Barra Única + Pílulas Compactas */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Esquerda: Avatar + Nível + Fala */}
            <div className="flex items-center gap-3">
              <EvolvingAvatar
                tierIndex={p.tierIndex}
                auraRank={p.bestBySlot.aura?.rank ?? 0}
                size="md"
                onClick={(e) => p.petMascot(e.currentTarget)}
                ariaLabel={ft(p.mascotMsgKey, p.mascotMsgVars)}
              />

              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="font-display tier-foil-title text-base sm:text-lg">
                    {ft(`tier_${curTier.id}`)} · {ft("levelWord")} {p.level}
                  </h2>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {p.xp} XP
                  </span>
                  {p.isXpLocked && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      {ft("xpPausedBadge")}
                    </span>
                  )}
                  {p.prestigeStars > 0 && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      ★ {p.prestigeStars}
                    </span>
                  )}
                  {titleAch && (
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-extrabold text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-200">
                      🏅 {ft(`title_${titleAch.id}`)}
                    </span>
                  )}
                </div>

                <p className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                  💬 {ft(p.mascotMsgKey, p.mascotMsgVars)}
                </p>
              </div>
            </div>

            {/* Direita: Barra XP + Prévia Inline + Pílulas + Botão Gaveta */}
            <div className="flex flex-col gap-2 md:min-w-[330px] md:items-end">
              <div className="flex w-full items-center gap-2">
                <div className="flex-1">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    <span>
                      {p.isXpLocked
                        ? ft("xpLockedBarTxt", {
                            cur: ft(`tier_${curTier.id}`),
                            max: ft(
                              `tier_${TIERS[p.unlockedTierIndex].id}`
                            ),
                          })
                        : nextTier
                          ? ft("xpNextTxt", {
                              n: remainingToNext,
                              tier: ft(`tier_${nextTier.id}`),
                            })
                          : ft("xpPrestigeTxt", { n: remainingToNext })}
                    </span>
                    <span className="tabular-nums">{tierPct}%</span>
                  </div>
                  <div
                    className={`h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${
                      p.isXpLocked ? "opacity-55" : ""
                    }`}
                  >
                    <div
                      className={`xp-bar-fill h-full rounded-full ${
                        tierPct >= 75 ? "xp-bar-goal-pulse" : ""
                      }`}
                      style={{ width: `${tierPct}%` }}
                    />
                  </div>
                </div>
                <MascotSvg
                  stage={nextTier ? nextTier.index : 5}
                  className="h-7 w-7 shrink-0"
                  uid="next_inline"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                  <Flame className="h-3 w-3" />
                  {p.streak}
                  {ft("daysUnit")}
                </span>

                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                    dailyPct >= 100
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : dailyPct >= 75
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {ft("dailyBadge", { pct: dailyPct })}
                </span>

                {p.comboCount >= 2 && (
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-[#BE123C] dark:bg-rose-950/70 dark:text-rose-300">
                    ⚡ {p.comboMult}x
                  </span>
                )}

                {p.overdriveCharges > 0 && (
                  <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-extrabold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                    {ft("overdriveBadge", { n: p.overdriveCharges })}
                  </span>
                )}

                <button
                  type="button"
                  title={ft("campfireTitle")}
                  disabled={p.campfireActive || p.campfireCharges <= 0}
                  onClick={(e) => p.toggleCampfire(e.currentTarget)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition-colors ${
                    p.campfireActive
                      ? "bg-amber-200 text-amber-950 dark:bg-amber-900/70 dark:text-amber-100"
                      : p.campfireCharges > 0
                        ? "bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
                        : "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600"
                  }`}
                >
                  {p.campfireActive
                    ? ft("campfireActiveBtn")
                    : ft("campfireBtn", { n: p.campfireCharges })}
                </button>

                <button
                  type="button"
                  onClick={() => p.setDeckExpanded(!p.deckExpanded)}
                  aria-expanded={p.deckExpanded}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {p.deckExpanded ? (
                    <>
                      <ChevronUp className="h-3 w-3" />
                      {ft("deckCollapse")}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3 w-3" />
                      {ft("deckExpand")}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => p.setDeckOpen(false)}
                  aria-label={ft("deckClose")}
                  title={ft("deckClose")}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-rose-100 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-rose-300"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Gaveta Expansível Simplificada */}
          {p.deckExpanded && (
            <div className="mt-3.5 border-t border-slate-200/80 pt-3.5 dark:border-slate-800">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("arena")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                      activeTab === "arena"
                        ? "bg-[#E11D48] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <Target className="h-3.5 w-3.5" />
                    {ft("tabArena")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("tiers")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                      activeTab === "tiers"
                        ? "bg-[#E11D48] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    {ft("tabTiers")}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => p.triggerQuickStudyAction(e.currentTarget)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#E11D48] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm hover:bg-[#BE123C] active:scale-95"
                  >
                    <Sparkles className="h-3 w-3" />
                    {ft("quickStudyBtn")}
                  </button>
                  <button
                    type="button"
                    onClick={p.toggleCursorFx}
                    aria-pressed={p.cursorFx}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-700 hover:border-[#E11D48] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {p.cursorFx ? ft("cursorOn") : ft("cursorOff")}
                  </button>
                </div>
              </div>

              {activeTab === "arena" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Missões Rápidas + Reroll */}
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display tier-foil-title text-sm">
                        {ft("questsTitle")}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
                        <Dices className="h-3 w-3 text-[#E11D48]" />
                        {ft("rerollsTxt", { n: p.rerolls })}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2">
                      {p.quests.map((q, idx) => {
                        const pct = Math.min(
                          100,
                          Math.round((q.progress / q.goal) * 100)
                        );
                        return (
                          <div
                            key={`${q.id}_${idx}`}
                            className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                                {ft(q.id)}
                              </p>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-extrabold text-[#E11D48] dark:text-rose-400">
                                  {q.claimed
                                    ? ft("questDone", { xp: q.xp })
                                    : `${q.progress}/${q.goal} · +${q.xp} XP`}
                                </span>
                                {!q.claimed && p.rerolls > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => p.rerollQuest(idx)}
                                    className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-600 hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-300"
                                  >
                                    {ft("rerollBtn")}
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  q.claimed ? "bg-emerald-500" : "bg-[#E11D48]"
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Modo Horda 35s */}
                  <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 to-rose-950 p-4 text-white dark:border-rose-900/50">
                    <div>
                      <span className="inline-block rounded-full bg-rose-500/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-200">
                        {ft("hordeKicker")}
                      </span>
                      <h3 className="font-display tier-foil-title mt-2 text-base">
                        {ft("hordeLauncherTitle")}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {ft("hordeLauncherSub")}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5">
                          {ft("hordeBuffSize", { n: buffSizePct })}
                        </span>
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5">
                          {ft("hordeBuffPower", { n: buffPowerPct })}
                        </span>
                        <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-amber-200">
                          {ft("hordeBest", { n: p.hordeBestScore })}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <p className="text-[11px] font-bold text-emerald-300">
                        {p.hordeDailyClaimed
                          ? ft("hordeDailyDone")
                          : ft("hordeDailyReady")}
                      </p>
                      <button
                        type="button"
                        onClick={p.openHordeModal}
                        className="w-full rounded-full bg-[#E11D48] px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition-transform hover:bg-[#BE123C] active:scale-95"
                      >
                        {ft("hordeStartBtn")}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Trilha dos 6 Tiers */}
                  <div>
                    <h3 className="font-display tier-foil-title text-sm">
                      {ft("tiersTitle")}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {ft("tiersSub")}
                    </p>
                    {p.isXpLocked && (
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50/90 px-3.5 py-2.5 text-xs dark:border-amber-700/60 dark:bg-amber-950/35">
                        <span className="font-bold text-amber-900 dark:text-amber-200">
                          {ft("xpLockedBanner", {
                            cur: ft(`tier_${curTier.id}`),
                            max: ft(
                              `tier_${TIERS[p.unlockedTierIndex].id}`
                            ),
                          })}
                        </span>
                        <button
                          type="button"
                          onClick={() => p.selectTier(p.unlockedTierIndex)}
                          className="shrink-0 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold text-white shadow-sm transition-colors hover:bg-emerald-700 active:scale-95"
                        >
                          {ft("resumeMaxTierBtn", {
                            tier: ft(
                              `tier_${TIERS[p.unlockedTierIndex].id}`
                            ),
                          })}
                        </button>
                      </div>
                    )}
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                      {TIERS.map((tier) => {
                        const unlocked = tier.index <= p.unlockedTierIndex;
                        const isCur = p.tierIndex === tier.index;
                        const isMaxUnlocked =
                          tier.index === p.unlockedTierIndex;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => p.selectTier(tier.index)}
                            aria-pressed={isCur}
                            className={`flex flex-col items-center rounded-2xl border p-2.5 text-center transition-all active:scale-95 ${
                              isCur && p.isXpLocked
                                ? "border-amber-500 bg-amber-50/80 shadow-sm ring-2 ring-amber-400/40 dark:border-amber-400 dark:bg-amber-950/40"
                                : isCur
                                  ? "border-[#E11D48] bg-rose-50/70 shadow-sm dark:border-rose-400 dark:bg-rose-950/40"
                                  : isMaxUnlocked && p.isXpLocked
                                    ? "border-emerald-500 bg-emerald-50/70 shadow-sm ring-2 ring-emerald-400/40 hover:bg-emerald-100/80 dark:border-emerald-400 dark:bg-emerald-950/35"
                                    : unlocked
                                      ? "border-slate-200 bg-white hover:border-[#E11D48]/60 hover:bg-rose-50/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-rose-400/50"
                                      : "border-slate-200/70 bg-slate-50 opacity-60 grayscale dark:border-slate-800 dark:bg-slate-950"
                            }`}
                          >
                            <MascotSvg
                              stage={tier.index}
                              className="h-10 w-10"
                              uid={`tile_${tier.id}`}
                            />
                            <strong className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                              {ft(`tier_${tier.id}`)}
                            </strong>
                            <span
                              className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                isCur && p.isXpLocked
                                  ? "bg-amber-200 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200"
                                  : isMaxUnlocked && p.isXpLocked
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                              }`}
                            >
                              {isCur && p.isXpLocked
                                ? ft("tierEquippedLocked")
                                : isCur
                                  ? ft("tierCurrent")
                                  : isMaxUnlocked && p.isXpLocked
                                    ? ft("tierSelectToUnlockXp")
                                    : unlocked
                                      ? ft("tierUseLook")
                                      : ft("tierLocked", { xp: tier.xp })}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Conquistas */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display tier-foil-title text-sm">
                          {ft("achsTitle")}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {ft("achsSub")}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          {ft("achActiveCountTxt", {
                            n: p.activeAchievementIds.length,
                          })}
                        </span>
                        <span className="rounded-full bg-rose-50 px-3 py-0.5 text-[11px] font-extrabold text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300">
                          {ft("achCounterTxt", {
                            n: p.unlockedAchievements.length,
                            total: ACHIEVEMENTS.length,
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {ACHIEVEMENTS.map((ach) => {
                        const curVal =
                          ach.metric === "xp"
                            ? p.xp
                            : ach.metric === "streak"
                              ? p.streak
                              : ach.metric === "actions"
                                ? p.actions
                                : p.discovered;
                        const unlocked = curVal >= ach.goal;
                        const isActive =
                          unlocked && p.activeAchievementIds.includes(ach.id);
                        return (
                          <button
                            key={ach.id}
                            type="button"
                            onClick={() => p.toggleAchievement(ach.id)}
                            aria-pressed={unlocked ? isActive : undefined}
                            className={`flex flex-col justify-between rounded-2xl border p-2.5 text-left transition-all active:scale-95 ${
                              isActive
                                ? "border-amber-300 bg-gradient-to-br from-amber-50/70 to-white shadow-sm ring-1 ring-amber-300/60 dark:border-amber-600/60 dark:from-slate-900 dark:to-slate-950"
                                : unlocked
                                  ? "border-slate-300 bg-white/80 hover:border-[#E11D48]/60 hover:bg-rose-50/20 dark:border-slate-700 dark:bg-slate-900/70 dark:hover:border-rose-400/50"
                                  : "border-slate-200 bg-slate-50 opacity-70 grayscale dark:border-slate-800 dark:bg-slate-950"
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <img
                                  src={ach.icon}
                                  alt=""
                                  className="h-7 w-7 shrink-0 object-contain"
                                />
                                <div className="min-w-0">
                                  <p className="truncate text-[10px] font-extrabold uppercase text-[#BE123C] dark:text-rose-300">
                                    {ft(`slot_${ach.slot}`)}
                                  </p>
                                  <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                                    {ft(`ach_${ach.id}`)}
                                  </p>
                                </div>
                              </div>
                              <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                                {ft(`ach_${ach.id}_d`)}
                              </p>
                            </div>
                            <span
                              className={`mt-2 inline-block w-fit rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                isActive
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                                  : unlocked
                                    ? "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                    : "bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                              }`}
                            >
                              {isActive
                                ? ft("statusToggleOff")
                                : unlocked
                                  ? ft("statusToggleOn")
                                  : ft("statusLocked", {
                                      cur: Math.min(curVal, ach.goal),
                                      goal: ach.goal,
                                    })}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
