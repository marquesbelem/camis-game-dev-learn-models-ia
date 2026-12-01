"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { isSfxMuted, playTapSfx, setSfxMuted } from "@/utils/soundEffects";

export function HeaderHUD() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(isSfxMuted());
  }, []);

  const handleToggleSound = () => {
    const next = !muted;
    setMuted(next);
    setSfxMuted(next);
    if (!next) playTapSfx();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Marca Camis GameDev */}
        <Link href="/" className="flex items-center gap-3 py-1">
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
              CAMIS AI ARENA VS
            </span>
            <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Claude • Gemini • Antigravity • Conceitos
            </span>
          </div>
        </Link>

        {/* Controles de Som e Tema */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={
              muted ? "Ativar efeitos sonoros" : "Silenciar efeitos sonoros"
            }
            title={muted ? "Ativar som" : "Silenciar som"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-blue-100 hover:text-blue-700 active:scale-95 dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-slate-700"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-slate-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#00A1E0]" />
            )}
          </button>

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
    </header>
  );
}
