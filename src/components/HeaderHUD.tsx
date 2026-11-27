"use client";

import React, { useState } from "react";
import { Moon, Sun, Star, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { CareerRank } from "@/hooks/useGameProgress";

interface HeaderHUDProps {
  xp: number;
  totalStars: number;
  maxStars: number;
  rank: CareerRank;
  easterEggFound: boolean;
  onUnlockEasterEgg: () => void;
}

export function HeaderHUD({
  xp,
  totalStars,
  maxStars,
  rank,
  easterEggFound,
  onUnlockEasterEgg,
}: HeaderHUDProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [logoTaps, setLogoTaps] = useState(0);
  const [eggToast, setEggToast] = useState(false);

  const xpPercent = rank.nextXp
    ? Math.min(
        100,
        Math.round(((xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100)
      )
    : 100;

  const handleLogoTap = () => {
    const next = logoTaps + 1;
    setLogoTaps(next);
    if (next >= 5 && !easterEggFound) {
      onUnlockEasterEgg();
      setEggToast(true);
      setTimeout(() => setEggToast(false), 3800);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Marca + Easter Egg */}
        <button
          type="button"
          onClick={handleLogoTap}
          title="Camis AI Quest (Toque 5x para um segredo!)"
          className="group flex items-center gap-3 rounded-full py-1 pr-2 text-left transition-transform active:scale-95"
        >
          <div className="flex h-11 shrink-0 items-center justify-center rounded-2xl bg-[#f0fafe] px-2.5 py-1.5 shadow-sm ring-1 ring-blue-200 sm:h-12 sm:px-3 dark:bg-slate-900 dark:ring-sky-500/40">
            <img
              src={
                mounted && theme === "dark"
                  ? "/brand/logo-branco-azul.png"
                  : "/brand/logo-amarelo-azul.png"
              }
              alt="Camis GameDev"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-xs tracking-wide text-[#00A1E0] sm:text-sm dark:text-sky-400">
              AI QUEST
            </span>
            <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Nv.{rank.levelNumber} • {rank.title}
            </span>
          </div>
        </button>

        {/* Barra de XP (visível a partir de sm, compacta no mobile) + Estrelas + Tema */}
        <div className="flex items-center gap-2">
          <div className="hidden w-32 flex-col gap-1 sm:flex">
            <div className="flex justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
              <span>{xp} XP</span>
              <span>{rank.nextXp ? `${rank.nextXp}` : "MAX"}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-500"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>

          <div
            className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-700/40"
            title="Estrelas conquistadas"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
            <span>
              {totalStars}/{maxStars}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Ativar Tema Claro"
                : "Ativar Tema Escuro"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-blue-100 hover:text-blue-700 active:scale-95 dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-slate-700"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Barra fina de XP exclusiva para mobile */}
      <div className="h-1 w-full bg-slate-200 sm:hidden dark:bg-slate-800">
        <div
          className="h-full rounded-r-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-500"
          style={{ width: `${xpPercent}%` }}
        />
      </div>

      {eggToast && (
        <div className="mx-auto flex max-w-md items-center justify-center gap-2 rounded-b-2xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
          <Sparkles className="h-4 w-4 text-amber-300" />
          Easter Egg Camis GameDev desbloqueado! (+100 XP)
        </div>
      )}
    </header>
  );
}
