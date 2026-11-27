"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ConceptId, PlayerProgress } from "@/types/game";
import { LEVELS_DATA } from "@/data/levelsData";
import { AI_CONCEPTS } from "@/data/conceptsData";

const PROGRESS_STORAGE_KEY = "camis-ai-learn-progress-v1";

const DEFAULT_PROGRESS: PlayerProgress = {
  completedLevels: {},
  xp: 0,
  unlockedBadges: [],
  visitedConcepts: [],
  simulatorRuns: 0,
  easterEggFound: false,
};

export interface CareerRank {
  levelNumber: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

const CAREER_RANKS: CareerRank[] = [
  { levelNumber: 1, title: "Dev Curioso", minXp: 0, nextXp: 250 },
  { levelNumber: 2, title: "Prompt Builder", minXp: 250, nextXp: 650 },
  { levelNumber: 3, title: "Engenheiro de RAG", minXp: 650, nextXp: 1200 },
  { levelNumber: 4, title: "Arquiteto Multi-Modelo", minXp: 1200, nextXp: 1900 },
  { levelNumber: 5, title: "Staff AI Engineer", minXp: 1900, nextXp: null },
];

function computeBadges(progress: PlayerProgress): string[] {
  const badges = new Set<string>(progress.unlockedBadges);
  const completedIds = Object.keys(progress.completedLevels);

  if (completedIds.length >= 1) badges.add("primeiro-deploy");

  const world1Done = LEVELS_DATA.filter((l) => l.worldId === "world-1").every((l) =>
    Boolean(progress.completedLevels[l.id])
  );
  if (world1Done) badges.add("mestre-fundamentos");

  const world2Done = LEVELS_DATA.filter((l) => l.worldId === "world-2").every((l) =>
    Boolean(progress.completedLevels[l.id])
  );
  if (world2Done) badges.add("arquiteto-rag-agentes");

  const world3Done = LEVELS_DATA.filter((l) => l.worldId === "world-3").every((l) =>
    Boolean(progress.completedLevels[l.id])
  );
  if (world3Done) badges.add("diplomata-claude-gemini");

  if (completedIds.length >= LEVELS_DATA.length) badges.add("staff-ai-engineer");

  const threeStarCount = Object.values(progress.completedLevels).filter(
    (entry) => entry.stars === 3
  ).length;
  if (threeStarCount >= 8) badges.add("perfeccionista-clean-code");

  if (progress.visitedConcepts.length >= 3 && progress.simulatorRuns >= 1) {
    badges.add("explorador-grimorio");
  }

  if (progress.easterEggFound) badges.add("easter-egg-camis");

  return Array.from(badges);
}

export function useGameProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(DEFAULT_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
        setProgress({
          ...DEFAULT_PROGRESS,
          ...parsed,
          completedLevels: parsed.completedLevels ?? {},
          unlockedBadges: parsed.unlockedBadges ?? [],
          visitedConcepts: parsed.visitedConcepts ?? [],
        });
      }
    } catch {
      setProgress(DEFAULT_PROGRESS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const persist = useCallback((updater: (prev: PlayerProgress) => PlayerProgress) => {
    setProgress((prev) => {
      const updated = updater(prev);
      const withBadges: PlayerProgress = {
        ...updated,
        unlockedBadges: computeBadges(updated),
      };
      try {
        window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(withBadges));
      } catch {
        // Ignora erro caso armazenamento esteja cheio/bloqueado
      }
      return withBadges;
    });
  }, []);

  /**
   * Registra conclusão da fase garantindo que REVISAR uma fase já concluída
   * NUNCA reduza estrelas ou remova progresso salvo.
   */
  const completeLevel = useCallback(
    (levelId: string, starsEarned: 1 | 2 | 3, xpReward: number) => {
      persist((prev) => {
        const existing = prev.completedLevels[levelId];
        const bestStars = existing
          ? (Math.max(existing.stars, starsEarned) as 1 | 2 | 3)
          : starsEarned;
        const gainedXp = existing ? 0 : xpReward;

        return {
          ...prev,
          xp: prev.xp + gainedXp,
          completedLevels: {
            ...prev.completedLevels,
            [levelId]: {
              stars: bestStars,
              completedAt: existing?.completedAt ?? new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const markConceptVisited = useCallback(
    (conceptId: ConceptId) => {
      persist((prev) => {
        if (prev.visitedConcepts.includes(conceptId)) return prev;
        return {
          ...prev,
          xp: prev.xp + 20,
          visitedConcepts: [...prev.visitedConcepts, conceptId],
        };
      });
    },
    [persist]
  );

  const recordSimulatorRun = useCallback(() => {
    persist((prev) => ({
      ...prev,
      simulatorRuns: prev.simulatorRuns + 1,
      xp: prev.simulatorRuns === 0 ? prev.xp + 30 : prev.xp,
    }));
  }, [persist]);

  const unlockEasterEgg = useCallback(() => {
    persist((prev) => {
      if (prev.easterEggFound) return prev;
      return {
        ...prev,
        easterEggFound: true,
        xp: prev.xp + 100,
      };
    });
  }, [persist]);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignora erro
    }
  }, []);

  const totalStars = useMemo(
    () =>
      Object.values(progress.completedLevels).reduce(
        (acc, item) => acc + item.stars,
        0
      ),
    [progress.completedLevels]
  );

  const maxStars = LEVELS_DATA.length * 3;
  const completedCount = Object.keys(progress.completedLevels).length;

  const currentRank = useMemo(() => {
    let rank = CAREER_RANKS[0];
    for (const candidate of CAREER_RANKS) {
      if (progress.xp >= candidate.minXp) {
        rank = candidate;
      }
    }
    return rank;
  }, [progress.xp]);

  return {
    progress,
    isLoaded,
    totalStars,
    maxStars,
    completedCount,
    totalLevels: LEVELS_DATA.length,
    totalConcepts: AI_CONCEPTS.length,
    currentRank,
    completeLevel,
    markConceptVisited,
    recordSimulatorRun,
    unlockEasterEgg,
    resetProgress,
  };
}
