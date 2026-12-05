"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { playSfx, type SfxName } from "@/utils/soundEffects";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import {
  ACHIEVEMENTS,
  type AchievementDefinition,
  type CardRewardId,
  type CosmeticSlot,
  DAILY_XP_GOAL,
  getComboMult,
  getGlobalLevel,
  getPrestigeStars,
  getTierIndex,
  QUEST_POOL,
  type QuestTrack,
  TIERS,
} from "./gamificationConfig";

const PROGRESS_STORAGE_KEY = "camis-ai-quest-progress";
export const XP_PER_LEVEL = 45;

export interface QuestProgressItem {
  id: string;
  track: QuestTrack;
  goal: number;
  xp: number;
  progress: number;
  claimed: boolean;
}

export type EquipSlotKey = "title" | "aura" | "crest";

export interface StoredProgress {
  xp: number;
  streak: number;
  lastDay: string | null;
  duels: string[];
  simRuns: string[];
  deepReads: string[];
  actions: number;
  crits: number;
  maxCombo: number;
  comboCount: number;
  overdriveCharges: number;
  campfireCharges: number;
  campfireActive: boolean;
  rerolls: number;
  dailyXp: number;
  daily75Done: boolean;
  daily100Done: boolean;
  cursorFx: boolean;
  deckExpanded: boolean;
  mascotMsgKey: string;
  mascotMsgVars: Record<string, string | number>;
  quests: QuestProgressItem[];
  hordeBestScore: number;
  hordeDailyClaimed: boolean;
  pinnedTierIndex: number | null;
  equippedSlotOverrides: Partial<Record<EquipSlotKey, string | null>>;
  disabledCelebrations: string[];
}

export interface TierUpInfo {
  prevIdx: number;
  nextIdx: number;
}

export interface ProgressContextValue {
  xp: number;
  level: number;
  xpInLevel: number;
  tierIndex: number;
  unlockedTierIndex: number;
  pinnedTierIndex: number | null;
  isXpLocked: boolean;
  prestigeStars: number;
  streak: number;
  discovered: number;
  actions: number;
  crits: number;
  comboCount: number;
  comboMult: number;
  overdriveCharges: number;
  campfireCharges: number;
  campfireActive: boolean;
  rerolls: number;
  dailyXp: number;
  dailyGoal: number;
  daily75Done: boolean;
  daily100Done: boolean;
  cursorFx: boolean;
  deckExpanded: boolean;
  deckOpen: boolean;
  mascotMsgKey: string;
  mascotMsgVars: Record<string, string | number>;
  quests: QuestProgressItem[];
  hordeBestScore: number;
  hordeDailyClaimed: boolean;
  unlockedAchievements: AchievementDefinition[];
  bestBySlot: Partial<Record<CosmeticSlot, AchievementDefinition>>;
  activeAchievementIds: string[];
  tierUpModal: TierUpInfo | null;
  mysteryCardsOpen: boolean;
  hordeOpen: boolean;
  lastEvent: { type: "xp" | "level_up"; value: number; id: number } | null;

  registerDuel: (
    key: string,
    kind?: "models" | "concepts",
    originEl?: HTMLElement | null
  ) => boolean;
  registerSimulatorRun: (
    signature: string,
    originEl?: HTMLElement | null
  ) => boolean;
  registerDeepRead: (slug: string, originEl?: HTMLElement | null) => boolean;
  registerShare: (key: string, originEl?: HTMLElement | null) => void;
  triggerQuickStudyAction: (originEl?: HTMLElement | null) => void;
  rerollQuest: (slotIndex: number) => void;
  toggleCampfire: (originEl?: HTMLElement | null) => void;
  claimMysteryCard: (rewardId: CardRewardId) => void;
  completeHordeMatch: (
    score: number,
    gemsCount: number,
    swallowed: number
  ) => { xpGain: number; isRecord: boolean };
  petMascot: (originEl?: HTMLElement | null) => void;
  triggerPixThanks: () => void;
  toggleCursorFx: () => void;
  selectTier: (targetIndex: number) => void;
  toggleAchievement: (achId: string) => void;
  setDeckExpanded: (expanded: boolean) => void;
  setDeckOpen: (open: boolean, silent?: boolean) => void;
  toggleDeckOpen: () => void;
  openMysteryCards: () => void;
  closeMysteryCards: () => void;
  openHordeModal: () => void;
  closeHordeModal: () => void;
  closeTierUpModal: () => void;
  notifyToast: (msg: string) => void;
}

function pickInitialQuests(): QuestProgressItem[] {
  return QUEST_POOL.slice(0, 3).map((q) => ({
    ...q,
    progress: 0,
    claimed: false,
  }));
}

const VALID_QUEST_IDS = new Set(QUEST_POOL.map((q) => q.id));

const EMPTY_STATE: StoredProgress = {
  xp: 0,
  streak: 0,
  lastDay: null,
  duels: [],
  simRuns: [],
  deepReads: [],
  actions: 0,
  crits: 0,
  maxCombo: 0,
  comboCount: 0,
  overdriveCharges: 0,
  campfireCharges: 2,
  campfireActive: false,
  rerolls: 3,
  dailyXp: 0,
  daily75Done: false,
  daily100Done: false,
  cursorFx: true,
  deckExpanded: false,
  mascotMsgKey: "m_welcome",
  mascotMsgVars: {},
  quests: pickInitialQuests(),
  hordeBestScore: 0,
  hordeDailyClaimed: false,
  pinnedTierIndex: null,
  equippedSlotOverrides: {},
  disabledCelebrations: [],
};

function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function syncDailyRollover(prev: StoredProgress): StoredProgress {
  const today = dayKey(new Date());
  if (prev.lastDay === today) return prev;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const streak = prev.lastDay === dayKey(yesterday) ? prev.streak + 1 : 1;
  return {
    ...prev,
    streak,
    lastDay: today,
    dailyXp: 0,
    daily75Done: false,
    daily100Done: false,
    campfireActive: false,
    hordeDailyClaimed: false,
    comboCount: 0,
    quests: pickInitialQuests(),
  };
}

function emitFx(name: string, detail?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

function getAchievementValue(
  metric: AchievementDefinition["metric"],
  s: Pick<StoredProgress, "xp" | "streak" | "actions" | "duels">
): number {
  if (metric === "xp") return s.xp;
  if (metric === "streak") return s.streak;
  if (metric === "actions") return s.actions;
  return s.duels.length;
}

function isProgressXpLocked(s: Pick<StoredProgress, "xp" | "pinnedTierIndex">): boolean {
  return s.pinnedTierIndex !== null && s.pinnedTierIndex < getTierIndex(s.xp);
}

const EQUIP_SLOTS: EquipSlotKey[] = ["title", "aura", "crest"];
const VALID_ACH_IDS = new Set(ACHIEVEMENTS.map((a) => a.id));

function computeActiveCosmetics(
  s: Pick<
    StoredProgress,
    "xp" | "streak" | "actions" | "duels" | "equippedSlotOverrides" | "disabledCelebrations"
  >
) {
  const unlockedAchievements = ACHIEVEMENTS.filter(
    (a) => getAchievementValue(a.metric, s) >= a.goal
  );
  const bestBySlot: Partial<Record<CosmeticSlot, AchievementDefinition>> = {};
  const activeIds = new Set<string>();

  for (const slot of EQUIP_SLOTS) {
    const slotUnlocked = unlockedAchievements.filter((a) => a.slot === slot);
    if (slotUnlocked.length === 0) continue;

    const override = s.equippedSlotOverrides?.[slot];
    if (override === null) continue;

    let chosen: AchievementDefinition | undefined;
    if (typeof override === "string") {
      chosen = slotUnlocked.find((a) => a.id === override);
    }
    if (!chosen) {
      chosen = slotUnlocked.reduce((best, cur) =>
        cur.rank > best.rank ? cur : best
      );
    }
    bestBySlot[slot] = chosen;
    activeIds.add(chosen.id);
  }

  const disabledSet = new Set(s.disabledCelebrations ?? []);
  const activeCelebrations = unlockedAchievements.filter(
    (a) => a.slot === "celebration" && !disabledSet.has(a.id)
  );
  for (const ach of activeCelebrations) {
    activeIds.add(ach.id);
    const cur = bestBySlot.celebration;
    if (!cur || ach.rank > cur.rank) {
      bestBySlot.celebration = ach;
    }
  }

  return { unlockedAchievements, bestBySlot, activeIds };
}

const ProgressContext = createContext<ProgressContextValue>(
  {} as ProgressContextValue
);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useI18n();
  const localeRef = useRef(locale);
  localeRef.current = locale;

  const [state, setState] = useState<StoredProgress>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [deckOpen, setDeckOpenState] = useState(false);
  const [tierUpModal, setTierUpModal] = useState<TierUpInfo | null>(null);
  const [mysteryCardsOpen, setMysteryCardsOpen] = useState(false);
  const [hordeOpen, setHordeOpen] = useState(false);
  const [lastEvent, setLastEvent] =
    useState<ProgressContextValue["lastEvent"]>(null);

  const pendingCardsRef = useRef(false);
  const lastRevisitRef = useRef(0);
  const lastLockNoticeRef = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;

  const ft = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      formatGamificationText(localeRef.current, key, vars),
    []
  );

  useEffect(() => {
    let loaded = EMPTY_STATE;
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<StoredProgress>;
        const validQuests =
          Array.isArray(p.quests) &&
          p.quests.length === 3 &&
          p.quests.every((q) => VALID_QUEST_IDS.has(q.id))
            ? p.quests
            : pickInitialQuests();
        const safeMsgKey =
          typeof p.mascotMsgKey === "string" &&
          p.mascotMsgKey !== "m_bossLow" &&
          p.mascotMsgKey !== "m_bossWin"
            ? p.mascotMsgKey
            : "m_welcome";

        const loadedXp = Math.max(0, Number(p.xp) || 0);
        const maxTier = getTierIndex(loadedXp);
        const validPinned =
          typeof p.pinnedTierIndex === "number" &&
          Number.isInteger(p.pinnedTierIndex) &&
          p.pinnedTierIndex >= 0 &&
          p.pinnedTierIndex < maxTier
            ? p.pinnedTierIndex
            : null;

        const cleanOverrides: Partial<Record<EquipSlotKey, string | null>> = {};
        if (p.equippedSlotOverrides && typeof p.equippedSlotOverrides === "object") {
          for (const slot of EQUIP_SLOTS) {
            const val = (p.equippedSlotOverrides as Record<string, unknown>)[slot];
            if (val === null) {
              cleanOverrides[slot] = null;
            } else if (typeof val === "string" && VALID_ACH_IDS.has(val)) {
              cleanOverrides[slot] = val;
            }
          }
        }
        const cleanDisabledCelebrations = Array.isArray(p.disabledCelebrations)
          ? p.disabledCelebrations.filter(
              (id): id is string => typeof id === "string" && VALID_ACH_IDS.has(id)
            )
          : [];

        loaded = {
          ...EMPTY_STATE,
          xp: loadedXp,
          streak: Math.max(0, Number(p.streak) || 0),
          lastDay: typeof p.lastDay === "string" ? p.lastDay : null,
          duels: Array.isArray(p.duels) ? p.duels : [],
          simRuns: Array.isArray(p.simRuns) ? p.simRuns : [],
          deepReads: Array.isArray(p.deepReads) ? p.deepReads : [],
          actions: Math.max(0, Number(p.actions) || 0),
          crits: Math.max(0, Number(p.crits) || 0),
          maxCombo: Math.max(0, Number(p.maxCombo) || 0),
          comboCount: Math.max(0, Number(p.comboCount) || 0),
          overdriveCharges: Math.max(0, Number(p.overdriveCharges) || 0),
          campfireCharges:
            typeof p.campfireCharges === "number" ? p.campfireCharges : 2,
          campfireActive: Boolean(p.campfireActive),
          rerolls: typeof p.rerolls === "number" ? p.rerolls : 3,
          dailyXp: Math.max(0, Number(p.dailyXp) || 0),
          daily75Done: Boolean(p.daily75Done),
          daily100Done: Boolean(p.daily100Done),
          cursorFx: p.cursorFx !== false,
          deckExpanded: false,
          mascotMsgKey: safeMsgKey,
          mascotMsgVars: p.mascotMsgVars ?? {},
          quests: validQuests,
          hordeBestScore: Math.max(0, Number(p.hordeBestScore) || 0),
          hordeDailyClaimed: Boolean(p.hordeDailyClaimed),
          pinnedTierIndex: validPinned,
          equippedSlotOverrides: cleanOverrides,
          disabledCelebrations: cleanDisabledCelebrations,
        };
      }
    } catch {
      // Ignora erro de storage
    }
    setState(syncDailyRollover(loaded));
    setHydrated(true);
  }, []);

  useEffect(() => {
    const unlockedIdx = getTierIndex(state.xp);
    const activeTierIdx =
      state.pinnedTierIndex !== null && state.pinnedTierIndex < unlockedIdx
        ? state.pinnedTierIndex
        : unlockedIdx;
    const tier = TIERS[activeTierIdx];
    const root = document.documentElement;
    root.dataset.tier = String(activeTierIdx);
    root.dataset.campfire = String(state.campfireActive);
    root.dataset.cursorFx = String(state.cursorFx);
    root.style.setProperty("--tier-primary", tier.colors[0]);
    root.style.setProperty("--tier-secondary", tier.colors[1]);
    root.style.setProperty("--tier-tertiary", tier.colors[2]);
    root.style.setProperty("--tier-spark", tier.spark);
    root.style.setProperty("--tier-glow", tier.glow);
    root.style.setProperty("--tier-glow-strong", tier.glowStrong);

    if (!hydrated) return;
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de storage
    }
  }, [state, hydrated]);

  const notifyToast = useCallback((msg: string) => {
    emitFx("camis-fx-toast", { msg });
  }, []);

  const notifyXpLocked = useCallback(
    (s: Pick<StoredProgress, "xp">) => {
      const now = Date.now();
      if (now - lastLockNoticeRef.current < 4500) return;
      lastLockNoticeRef.current = now;
      const maxTier = TIERS[getTierIndex(s.xp)];
      notifyToast(ft("toastXpBlocked", { maxTier: ft(`tier_${maxTier.id}`) }));
    },
    [ft, notifyToast]
  );

  const applyProgress = useCallback(
    (opts: {
      xpDelta: number;
      originEl?: HTMLElement | null;
      sfxName?: SfxName;
      allowCrit?: boolean;
      trackAction?: boolean;
      questUpdates?: Partial<Record<QuestTrack, number>>;
      extraState?: (prev: StoredProgress) => Partial<StoredProgress>;
    }) => {
      const prev = stateRef.current;
      if (isProgressXpLocked(prev)) {
        notifyXpLocked(prev);
        return;
      }
      const prevTierIdx = getTierIndex(prev.xp);
      const prevAchs = new Set(
        ACHIEVEMENTS.filter(
          (a) => getAchievementValue(a.metric, prev) >= a.goal
        ).map((a) => a.id)
      );

      let nextCombo = prev.comboCount;
      if (opts.trackAction) {
        nextCombo = Math.min(4, prev.comboCount + 1);
      }
      const comboMult = getComboMult(nextCombo);
      const isCrit = Boolean(opts.allowCrit && Math.random() < 0.15);
      const hasOverdrive = prev.overdriveCharges > 0 && opts.xpDelta > 0;
      const mult = comboMult * (isCrit ? 2 : 1) * (hasOverdrive ? 2 : 1);

      const finalXp = Math.max(0, Math.round(opts.xpDelta * mult));
      const newXp = prev.xp + finalXp;
      const newDailyXp = prev.dailyXp + finalXp;
      const newActions = prev.actions + (opts.trackAction ? 1 : 0);
      const newCrits = prev.crits + (isCrit ? 1 : 0);
      const newMaxCombo = Math.max(prev.maxCombo, nextCombo);

      const trackDelta: Partial<Record<QuestTrack, number>> = {
        ...(opts.questUpdates ?? {}),
      };
      if (isCrit) {
        trackDelta.crits = (trackDelta.crits ?? 0) + 1;
      }

      let questBonusXp = 0;
      const completedQuestIds: string[] = [];
      const nextQuests = prev.quests.map((q) => {
        if (q.claimed) return q;
        let nextProg = q.progress;
        if (q.track === "maxCombo") {
          nextProg = Math.max(q.progress, nextCombo);
        } else if (trackDelta[q.track]) {
          nextProg = q.progress + (trackDelta[q.track] ?? 0);
        }
        if (nextProg >= q.goal) {
          questBonusXp += q.xp;
          completedQuestIds.push(q.id);
          return { ...q, progress: q.goal, claimed: true };
        }
        return { ...q, progress: nextProg };
      });

      const totalNewXp = newXp + questBonusXp;
      const totalDailyXp = newDailyXp + questBonusXp;

      const hit75 =
        !prev.daily75Done && totalDailyXp >= Math.round(DAILY_XP_GOAL * 0.75);
      const hit100 = !prev.daily100Done && totalDailyXp >= DAILY_XP_GOAL;

      let nextCampfire = prev.campfireCharges;
      if (hit100) nextCampfire = Math.min(5, nextCampfire + 1);

      let mascotMsgKey = prev.mascotMsgKey;
      let mascotMsgVars = prev.mascotMsgVars;
      if (isCrit) {
        mascotMsgKey = "m_crit";
        mascotMsgVars = {};
      } else if (nextCombo >= 3) {
        mascotMsgKey = "m_combo";
        mascotMsgVars = { mult: comboMult };
      } else {
        const curTier = getTierIndex(totalNewXp);
        const nextTier = TIERS[curTier + 1];
        if (nextTier && nextTier.xp - totalNewXp <= 30) {
          mascotMsgKey = "m_nearTier";
          mascotMsgVars = {};
        }
      }

      const extra = opts.extraState ? opts.extraState(prev) : {};

      let updated: StoredProgress = {
        ...prev,
        ...extra,
        xp: totalNewXp,
        dailyXp: totalDailyXp,
        daily75Done: prev.daily75Done || hit75,
        daily100Done: prev.daily100Done || hit100,
        actions: newActions,
        crits: newCrits,
        maxCombo: newMaxCombo,
        comboCount: nextCombo,
        overdriveCharges: hasOverdrive
          ? Math.max(0, prev.overdriveCharges - 1)
          : prev.overdriveCharges,
        campfireCharges: nextCampfire,
        mascotMsgKey,
        mascotMsgVars,
        quests: nextQuests,
      };

      const newlyUnlocked: AchievementDefinition[] = [];
      const nextOverrides = { ...updated.equippedSlotOverrides };
      let overridesChanged = false;
      for (const ach of ACHIEVEMENTS) {
        if (prevAchs.has(ach.id)) continue;
        if (getAchievementValue(ach.metric, updated) >= ach.goal) {
          newlyUnlocked.push(ach);
          if (
            ach.slot !== "celebration" &&
            typeof nextOverrides[ach.slot] === "string"
          ) {
            delete nextOverrides[ach.slot];
            overridesChanged = true;
          }
        }
      }
      if (overridesChanged) {
        updated = { ...updated, equippedSlotOverrides: nextOverrides };
      }

      stateRef.current = updated;
      setState(updated);

      const activeAfter = computeActiveCosmetics(updated);
      const nextTierIdx = getTierIndex(totalNewXp);
      const isFoil = activeAfter.activeIds.has("legendSovereign");
      const useSymbols = activeAfter.activeIds.has("goldenAscent");
      if (finalXp > 0) {
        emitFx("camis-fx-float", {
          text: isCrit
            ? `💥 ${ft("critPill")} +${finalXp} XP`
            : `+${finalXp} XP`,
          rect: opts.originEl?.getBoundingClientRect() ?? null,
          isFoil,
          isCrit,
        });
        const gemCount = Math.min(18, Math.max(6, Math.round(finalXp / 4)));
        emitFx("camis-fx-gems", {
          count: gemCount,
          rect: opts.originEl?.getBoundingClientRect() ?? null,
        });
      }

      if (isCrit) {
        playSfx("moeda");
        notifyToast(ft("toastCrit"));
      }

      for (const qId of completedQuestIds) {
        const qDef = QUEST_POOL.find((item) => item.id === qId);
        if (qDef) {
          playSfx("missao");
          notifyToast(ft("toastQuestDone", { name: ft(qId), xp: qDef.xp }));
        }
      }

      if (hit75 && !hit100) {
        playSfx("dia_75");
        notifyToast(ft("toastDaily75"));
      }
      if (hit100) {
        playSfx("dia_100");
        notifyToast(ft("toastDaily100"));
        emitFx("camis-fx-confetti", {
          tierIdx: nextTierIdx,
          useSymbols,
        });
      }

      for (const ach of newlyUnlocked) {
        playSfx("conquista");
        notifyToast(ft("toastAch", { name: ft(`ach_${ach.id}`) }));
      }

      if (nextTierIdx > prevTierIdx) {
        playSfx("level_up");
        setLastEvent({
          type: "level_up",
          value: getGlobalLevel(totalNewXp),
          id: Date.now(),
        });
        setTierUpModal({ prevIdx: prevTierIdx, nextIdx: nextTierIdx });
        emitFx("camis-fx-confetti", {
          tierIdx: nextTierIdx,
          useSymbols,
          shockwave: true,
        });
        notifyToast(
          ft("toastTierUp", { tier: ft(`tier_${TIERS[nextTierIdx].id}`) })
        );
        if (hit100) {
          pendingCardsRef.current = true;
        }
      } else {
        if (finalXp > 0) {
          setLastEvent({ type: "xp", value: finalXp, id: Date.now() });
          if (!isCrit) playSfx(opts.sfxName ?? "xp");
        }
        if (hit100) {
          setMysteryCardsOpen(true);
        }
      }
    },
    [ft, notifyToast, notifyXpLocked]
  );

  const registerDuel = useCallback(
    (
      key: string,
      kind: "models" | "concepts" = "models",
      originEl?: HTMLElement | null
    ) => {
      const current = stateRef.current;
      const isNew = !current.duels.includes(key);
      if (isNew) {
        applyProgress({
          xpDelta: 25,
          originEl,
          sfxName: "xp",
          allowCrit: true,
          trackAction: true,
          questUpdates:
            kind === "concepts" ? { duels: 1, concepts: 1 } : { duels: 1 },
          extraState: (p) => ({ duels: [...p.duels, key] }),
        });
        return true;
      }
      const now = Date.now();
      if (now - lastRevisitRef.current > 4000) {
        lastRevisitRef.current = now;
        applyProgress({
          xpDelta: 8,
          originEl,
          sfxName: "xp",
          allowCrit: true,
          trackAction: true,
          questUpdates: kind === "concepts" ? { concepts: 1 } : undefined,
        });
      }
      return false;
    },
    [applyProgress]
  );

  const registerSimulatorRun = useCallback(
    (signature: string, originEl?: HTMLElement | null) => {
      const current = stateRef.current;
      const isNew = !current.simRuns.includes(signature);
      applyProgress({
        xpDelta: isNew ? 20 : 6,
        originEl,
        sfxName: "xp",
        allowCrit: true,
        trackAction: true,
        questUpdates: { simulator: 1 },
        extraState: isNew
          ? (p) => ({ simRuns: [...p.simRuns, signature] })
          : undefined,
      });
      return isNew;
    },
    [applyProgress]
  );

  const registerDeepRead = useCallback(
    (slug: string, originEl?: HTMLElement | null) => {
      const current = stateRef.current;
      if (current.deepReads.includes(slug)) return false;
      applyProgress({
        xpDelta: 20,
        originEl,
        sfxName: "missao",
        allowCrit: true,
        trackAction: true,
        questUpdates: { duels: 1 },
        extraState: (p) => ({ deepReads: [...p.deepReads, slug] }),
      });
      return true;
    },
    [applyProgress]
  );

  const registerShare = useCallback(
    (key: string, originEl?: HTMLElement | null) => {
      applyProgress({
        xpDelta: 15,
        originEl,
        sfxName: "xp",
        allowCrit: false,
        trackAction: true,
        extraState: (p) =>
          p.duels.includes(key) ? {} : { duels: [...p.duels, key] },
      });
    },
    [applyProgress]
  );

  const triggerQuickStudyAction = useCallback(
    (originEl?: HTMLElement | null) => {
      applyProgress({
        xpDelta: 12,
        originEl,
        sfxName: "xp",
        allowCrit: true,
        trackAction: true,
      });
    },
    [applyProgress]
  );

  const rerollQuest = useCallback((slotIndex: number) => {
    const current = stateRef.current;
    if (current.rerolls <= 0) return;
    const activeIds = new Set(current.quests.map((q) => q.id));
    const candidates = QUEST_POOL.filter((q) => !activeIds.has(q.id));
    const picked =
      candidates[Math.floor(Math.random() * candidates.length)] ?? QUEST_POOL[0];
    playSfx("clique");
    setState((prev) => ({
      ...prev,
      rerolls: Math.max(0, prev.rerolls - 1),
      quests: prev.quests.map((q, idx) =>
        idx === slotIndex ? { ...picked, progress: 0, claimed: false } : q
      ),
    }));
  }, []);

  const toggleCampfire = useCallback(
    (originEl?: HTMLElement | null) => {
      const current = stateRef.current;
      if (current.campfireActive || current.campfireCharges <= 0) return;
      if (isProgressXpLocked(current)) {
        notifyXpLocked(current);
        return;
      }
      notifyToast(ft("toastCampfire"));
      applyProgress({
        xpDelta: 20,
        originEl,
        sfxName: "streak",
        allowCrit: false,
        trackAction: false,
        extraState: (p) => ({
          campfireCharges: Math.max(0, p.campfireCharges - 1),
          campfireActive: true,
          streak: Math.max(1, p.streak),
          mascotMsgKey: "m_campfire",
          mascotMsgVars: {},
        }),
      });
    },
    [applyProgress, ft, notifyToast, notifyXpLocked]
  );

  const claimMysteryCard = useCallback(
    (rewardId: CardRewardId) => {
      const current = stateRef.current;
      if (isProgressXpLocked(current)) {
        notifyXpLocked(current);
        return;
      }
      if (rewardId === "overdrive") {
        playSfx("conquista");
        setState((prev) => ({
          ...prev,
          overdriveCharges: prev.overdriveCharges + 3,
          mascotMsgKey: "m_overdrive",
          mascotMsgVars: {},
        }));
      } else if (rewardId === "comboSurge") {
        applyProgress({
          xpDelta: 75,
          sfxName: "missao",
          allowCrit: false,
          extraState: (p) => ({
            comboCount: 4,
            maxCombo: Math.max(p.maxCombo, 4),
          }),
        });
      } else if (rewardId === "supplies") {
        applyProgress({
          xpDelta: 35,
          sfxName: "conquista",
          allowCrit: false,
          extraState: (p) => ({
            campfireCharges: Math.min(5, p.campfireCharges + 1),
            rerolls: p.rerolls + 2,
          }),
        });
      } else if (rewardId === "jackpot") {
        applyProgress({
          xpDelta: 120,
          sfxName: "conquista",
          allowCrit: false,
        });
      }
    },
    [applyProgress, notifyXpLocked]
  );

  const completeHordeMatch = useCallback(
    (score: number, gemsCount: number, _swallowed: number) => {
      const current = stateRef.current;
      const isRecord = score > current.hordeBestScore;
      let xpGain = 0;

      if (isProgressXpLocked(current)) {
        notifyXpLocked(current);
        if (isRecord) {
          setState((prev) => ({ ...prev, hordeBestScore: score }));
        }
        return { xpGain: 0, isRecord };
      }

      if (!current.hordeDailyClaimed) {
        xpGain = Math.min(120, 30 + Math.round(gemsCount * 2));
        notifyToast(ft("toastHordeBonus", { xp: xpGain }));
        applyProgress({
          xpDelta: xpGain,
          sfxName: "dia_100",
          allowCrit: false,
          extraState: (p) => ({
            hordeDailyClaimed: true,
            hordeBestScore: isRecord ? score : p.hordeBestScore,
          }),
        });
      } else if (isRecord) {
        setState((prev) => ({ ...prev, hordeBestScore: score }));
      }
      return { xpGain, isRecord };
    },
    [applyProgress, ft, notifyToast, notifyXpLocked]
  );

  const petMascot = useCallback((originEl?: HTMLElement | null) => {
    const keys = ["m_pet1", "m_pet2", "m_pet3"];
    const picked = keys[Math.floor(Math.random() * keys.length)];
    playSfx("clique");
    setState((prev) => ({
      ...prev,
      mascotMsgKey: picked,
      mascotMsgVars: {},
    }));
    emitFx("camis-fx-float", {
      text: "💚",
      rect: originEl?.getBoundingClientRect() ?? null,
      isFoil: false,
    });
  }, []);

  const triggerPixThanks = useCallback(() => {
    setState((prev) => ({
      ...prev,
      mascotMsgKey: "m_pixThanks",
      mascotMsgVars: {},
    }));
    notifyToast(ft("toastPixCopied"));
    playSfx("moeda");
  }, [ft, notifyToast]);

  const toggleCursorFx = useCallback(() => {
    playSfx("clique");
    setState((prev) => ({ ...prev, cursorFx: !prev.cursorFx }));
  }, []);

  const selectTier = useCallback(
    (targetIndex: number) => {
      const current = stateRef.current;
      const maxIdx = getTierIndex(current.xp);
      const targetTier = TIERS[targetIndex];
      if (!targetTier) return;

      if (targetIndex > maxIdx) {
        playSfx("clique");
        notifyToast(
          ft("toastTierLockedNeedXp", {
            xp: targetTier.xp,
            tier: ft(`tier_${targetTier.id}`),
          })
        );
        return;
      }

      const maxTier = TIERS[maxIdx];
      if (targetIndex === maxIdx) {
        const wasLocked = isProgressXpLocked(current);
        playSfx(wasLocked ? "toggle_on" : "clique");
        setState((prev) => ({
          ...prev,
          pinnedTierIndex: null,
          mascotMsgKey: wasLocked ? "m_tierResumed" : prev.mascotMsgKey,
          mascotMsgVars: wasLocked
            ? { tier: ft(`tier_${maxTier.id}`) }
            : prev.mascotMsgVars,
        }));
        if (wasLocked) {
          notifyToast(
            ft("toastTierResumed", { tier: ft(`tier_${maxTier.id}`) })
          );
        }
        return;
      }

      playSfx("toggle_off");
      setState((prev) => ({
        ...prev,
        pinnedTierIndex: targetIndex,
        mascotMsgKey: "m_tierPinned",
        mascotMsgVars: {
          tier: ft(`tier_${targetTier.id}`),
          maxTier: ft(`tier_${maxTier.id}`),
        },
      }));
      notifyToast(
        ft("toastTierPinned", {
          tier: ft(`tier_${targetTier.id}`),
          maxTier: ft(`tier_${maxTier.id}`),
        })
      );
    },
    [ft, notifyToast]
  );

  const toggleAchievement = useCallback(
    (achId: string) => {
      const ach = ACHIEVEMENTS.find((a) => a.id === achId);
      if (!ach) return;

      const current = stateRef.current;
      const unlocked = getAchievementValue(ach.metric, current) >= ach.goal;
      if (!unlocked) {
        playSfx("clique");
        notifyToast(
          ft("toastAchStillLocked", { desc: ft(`ach_${ach.id}_d`) })
        );
        return;
      }

      const achName = ft(`ach_${ach.id}`);
      if (ach.slot === "celebration") {
        const isDisabled = current.disabledCelebrations.includes(ach.id);
        playSfx(isDisabled ? "toggle_on" : "toggle_off");
        setState((prev) => ({
          ...prev,
          disabledCelebrations: isDisabled
            ? prev.disabledCelebrations.filter((id) => id !== ach.id)
            : [...prev.disabledCelebrations, ach.id],
        }));
        notifyToast(
          ft(isDisabled ? "toastAchEnabled" : "toastAchDisabled", {
            name: achName,
          })
        );
        return;
      }

      const slot = ach.slot;
      const currentlyActive =
        computeActiveCosmetics(current).activeIds.has(ach.id);
      playSfx(currentlyActive ? "toggle_off" : "toggle_on");
      setState((prev) => ({
        ...prev,
        equippedSlotOverrides: {
          ...prev.equippedSlotOverrides,
          [slot]: currentlyActive ? null : ach.id,
        },
      }));
      notifyToast(
        ft(currentlyActive ? "toastAchDisabled" : "toastAchEnabled", {
          name: achName,
        })
      );
    },
    [ft, notifyToast]
  );

  const setDeckExpanded = useCallback((expanded: boolean) => {
    playSfx("clique");
    setState((prev) => ({ ...prev, deckExpanded: expanded }));
  }, []);

  const setDeckOpen = useCallback((open: boolean, silent = false) => {
    if (!silent) playSfx("clique");
    setDeckOpenState(open);
  }, []);

  const toggleDeckOpen = useCallback(() => {
    playSfx("clique");
    setDeckOpenState((prev) => !prev);
  }, []);

  const closeTierUpModal = useCallback(() => {
    playSfx("clique");
    setTierUpModal(null);
    if (pendingCardsRef.current) {
      pendingCardsRef.current = false;
      setMysteryCardsOpen(true);
    }
  }, []);

  const cosmetics = useMemo(() => {
    const { unlockedAchievements, bestBySlot, activeIds } =
      computeActiveCosmetics(state);
    return {
      unlockedAchievements,
      bestBySlot,
      activeAchievementIds: Array.from(activeIds),
    };
  }, [state]);

  const value = useMemo<ProgressContextValue>(() => {
    const level = getGlobalLevel(state.xp);
    const xpInLevel = state.xp % XP_PER_LEVEL;
    const unlockedTierIndex = getTierIndex(state.xp);
    const isXpLocked = isProgressXpLocked(state);
    const activeTierIndex = isXpLocked
      ? (state.pinnedTierIndex as number)
      : unlockedTierIndex;
    return {
      xp: state.xp,
      level,
      xpInLevel,
      tierIndex: activeTierIndex,
      unlockedTierIndex,
      pinnedTierIndex: state.pinnedTierIndex,
      isXpLocked,
      prestigeStars: getPrestigeStars(state.xp),
      streak: state.streak,
      discovered: state.duels.length,
      actions: state.actions,
      crits: state.crits,
      comboCount: state.comboCount,
      comboMult: getComboMult(state.comboCount),
      overdriveCharges: state.overdriveCharges,
      campfireCharges: state.campfireCharges,
      campfireActive: state.campfireActive,
      rerolls: state.rerolls,
      dailyXp: state.dailyXp,
      dailyGoal: DAILY_XP_GOAL,
      daily75Done: state.daily75Done,
      daily100Done: state.daily100Done,
      cursorFx: state.cursorFx,
      deckExpanded: state.deckExpanded,
      deckOpen,
      mascotMsgKey: state.mascotMsgKey,
      mascotMsgVars: state.mascotMsgVars,
      quests: state.quests,
      hordeBestScore: state.hordeBestScore,
      hordeDailyClaimed: state.hordeDailyClaimed,
      unlockedAchievements: cosmetics.unlockedAchievements,
      bestBySlot: cosmetics.bestBySlot,
      activeAchievementIds: cosmetics.activeAchievementIds,
      tierUpModal,
      mysteryCardsOpen,
      hordeOpen,
      lastEvent,

      registerDuel,
      registerSimulatorRun,
      registerDeepRead,
      registerShare,
      triggerQuickStudyAction,
      rerollQuest,
      toggleCampfire,
      claimMysteryCard,
      completeHordeMatch,
      petMascot,
      triggerPixThanks,
      toggleCursorFx,
      selectTier,
      toggleAchievement,
      setDeckExpanded,
      setDeckOpen,
      toggleDeckOpen,
      openMysteryCards: () => setMysteryCardsOpen(true),
      closeMysteryCards: () => setMysteryCardsOpen(false),
      openHordeModal: () => setHordeOpen(true),
      closeHordeModal: () => setHordeOpen(false),
      closeTierUpModal,
      notifyToast,
    };
  }, [
    state,
    deckOpen,
    cosmetics,
    tierUpModal,
    mysteryCardsOpen,
    hordeOpen,
    lastEvent,
    registerDuel,
    registerSimulatorRun,
    registerDeepRead,
    registerShare,
    triggerQuickStudyAction,
    rerollQuest,
    toggleCampfire,
    claimMysteryCard,
    completeHordeMatch,
    petMascot,
    triggerPixThanks,
    toggleCursorFx,
    selectTier,
    toggleAchievement,
    setDeckExpanded,
    setDeckOpen,
    toggleDeckOpen,
    closeTierUpModal,
    notifyToast,
  ]);

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
