"use client";

import React, { useState } from "react";
import { HeaderHUD } from "@/components/HeaderHUD";
import { AppTab, BottomNav } from "@/components/BottomNav";
import { TrailMap } from "@/components/TrailMap";
import { CodexView } from "@/components/CodexView";
import { SimulatorView } from "@/components/SimulatorView";
import { CommunityView } from "@/components/CommunityView";
import { LevelPlayerModal } from "@/components/LevelPlayerModal";
import { FooterSignature } from "@/components/FooterSignature";
import { useGameProgress } from "@/hooks/useGameProgress";
import { LEVELS_DATA } from "@/data/levelsData";
import { LevelSpec } from "@/types/game";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<AppTab>("trail");
  const [activeLevel, setActiveLevel] = useState<LevelSpec | null>(null);

  const {
    progress,
    totalStars,
    maxStars,
    currentRank,
    completeLevel,
    markConceptVisited,
    recordSimulatorRun,
    unlockEasterEgg,
    resetProgress,
  } = useGameProgress();

  const nextLevelForActive = activeLevel
    ? LEVELS_DATA.find((l) => l.order === activeLevel.order + 1) ?? null
    : null;

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderHUD
        xp={progress.xp}
        totalStars={totalStars}
        maxStars={maxStars}
        rank={currentRank}
        easterEggFound={progress.easterEggFound}
        onUnlockEasterEgg={unlockEasterEgg}
      />

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-3 pt-5 sm:px-6">
        {activeTab === "trail" && (
          <TrailMap progress={progress} onSelectLevel={setActiveLevel} />
        )}
        {activeTab === "codex" && (
          <CodexView
            visitedConcepts={progress.visitedConcepts}
            onVisitConcept={markConceptVisited}
          />
        )}
        {activeTab === "simulator" && (
          <SimulatorView onRunSimulation={recordSimulatorRun} />
        )}
        {activeTab === "community" && (
          <CommunityView
            progress={progress}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <FooterSignature onNavigate={setActiveTab} />

      {activeLevel && (
        <LevelPlayerModal
          level={activeLevel}
          alreadyCompletedStars={progress.completedLevels[activeLevel.id]?.stars}
          hasNextLevel={Boolean(nextLevelForActive)}
          onClose={() => setActiveLevel(null)}
          onComplete={completeLevel}
          onNextLevel={() => {
            if (nextLevelForActive) {
              setActiveLevel(nextLevelForActive);
            } else {
              setActiveLevel(null);
            }
          }}
        />
      )}
    </div>
  );
}
