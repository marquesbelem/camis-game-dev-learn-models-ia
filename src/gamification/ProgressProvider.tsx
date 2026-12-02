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
import { playSfx } from "@/utils/soundEffects";

const PROGRESS_STORAGE_KEY = "camis-ai-quest-progress";
export const XP_PER_LEVEL = 100;
const XP_PER_NEW_DUEL = 10;

interface StoredProgress {
  xp: number;
  streak: number;
  lastDay: string | null;
  duels: string[];
}

export interface ProgressContextValue {
  xp: number;
  level: number;
  xpInLevel: number;
  streak: number;
  discovered: number;
  /** Registra um duelo explorado. Retorna true se for inédito. */
  registerDuel: (key: string) => boolean;
  /** Última recompensa (para feedback visual/aria-live). */
  lastEvent: { type: "xp" | "level_up"; value: number; id: number } | null;
}

const EMPTY: StoredProgress = { xp: 0, streak: 0, lastDay: null, duels: [] };

const ProgressContext = createContext<ProgressContextValue>({
  xp: 0,
  level: 1,
  xpInLevel: 0,
  streak: 0,
  discovered: 0,
  registerDuel: () => false,
  lastEvent: null,
});

function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function nextStreak(prev: StoredProgress): StoredProgress {
  const today = dayKey(new Date());
  if (prev.lastDay === today) return prev;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const streak = prev.lastDay === dayKey(yesterday) ? prev.streak + 1 : 1;
  return { ...prev, streak, lastDay: today };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredProgress>(EMPTY);
  const [lastEvent, setLastEvent] =
    useState<ProgressContextValue["lastEvent"]>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Carrega progresso salvo e atualiza a sequência diária
  useEffect(() => {
    let loaded = EMPTY;
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProgress>;
        loaded = {
          xp: Number(parsed.xp) || 0,
          streak: Number(parsed.streak) || 0,
          lastDay: typeof parsed.lastDay === "string" ? parsed.lastDay : null,
          duels: Array.isArray(parsed.duels) ? parsed.duels : [],
        };
      }
    } catch {
      // Ignora erro de storage
    }
    setState(nextStreak(loaded));
  }, []);

  useEffect(() => {
    if (state === EMPTY) return;
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erro de storage
    }
  }, [state]);

  const registerDuel = useCallback((key: string) => {
    const current = stateRef.current;
    if (current.duels.includes(key)) return false;
    const prevLevel = Math.floor(current.xp / XP_PER_LEVEL) + 1;
    const xp = current.xp + XP_PER_NEW_DUEL;
    const level = Math.floor(xp / XP_PER_LEVEL) + 1;
    setState({ ...current, xp, duels: [...current.duels, key] });
    const id = Date.now();
    if (level > prevLevel) {
      setLastEvent({ type: "level_up", value: level, id });
      playSfx("level_up");
    } else {
      setLastEvent({ type: "xp", value: XP_PER_NEW_DUEL, id });
      playSfx("xp");
    }
    return true;
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      xp: state.xp,
      level: Math.floor(state.xp / XP_PER_LEVEL) + 1,
      xpInLevel: state.xp % XP_PER_LEVEL,
      streak: state.streak,
      discovered: state.duels.length,
      registerDuel,
      lastEvent,
    }),
    [state, registerDuel, lastEvent]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
