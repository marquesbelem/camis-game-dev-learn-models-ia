"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/dictionaries";
import { useProgress, XP_PER_LEVEL } from "@/gamification/ProgressProvider";
import { isSfxEnabled, playSfx, setSfxEnabled } from "@/utils/soundEffects";

const LOCALES: Locale[] = ["pt", "en"];

export function HeaderHUD() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const { level, xpInLevel, streak, lastEvent } = useProgress();
  // Efeitos sonoros: opt-in, desligado por padrão
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    setSoundOn(isSfxEnabled());
  }, []);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSfxEnabled(next);
    playSfx(next ? "toggle_on" : "toggle_off", true);
  };

  const handleLocale = (next: Locale) => {
    if (next === locale) return;
    setLocale(next);
    playSfx("clique");
  };

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-blue-100 hover:text-blue-700 active:scale-95 dark:bg-slate-800 dark:text-sky-300 dark:hover:bg-slate-700";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Marca Camis GameDev */}
        <Link href="/" className="flex items-center gap-3 py-1">
          <div className="leading-tight">
            <span className="font-display block text-xs tracking-wide text-[#00A1E0] sm:text-sm dark:text-sky-400">
              {t("brand.name")}
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:block dark:text-slate-400">
              {t("header.tagline")}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {/* HUD de gamificação: nível, XP e sequência */}
          <div
            className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-extrabold text-slate-700 min-[420px]:flex dark:bg-slate-800 dark:text-slate-200"
            aria-live="polite"
          >
            <span>
              {t("hud.level")} {level}
            </span>
            <div
              role="progressbar"
              aria-label={t("hud.progressAria")}
              aria-valuemin={0}
              aria-valuemax={XP_PER_LEVEL}
              aria-valuenow={xpInLevel}
              className="h-2 w-14 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700"
            >
              <div
                className="h-full rounded-full bg-[#00A1E0] transition-all"
                style={{ width: `${(xpInLevel / XP_PER_LEVEL) * 100}%` }}
              />
            </div>
            <span
              title={t("hud.streakDays", { n: streak })}
              className="inline-flex items-center gap-0.5 text-[#FFA300]"
            >
              <Flame className="h-3.5 w-3.5" />
              {streak}
            </span>
            <span className="sr-only">
              {lastEvent?.type === "level_up"
                ? t("hud.levelUp", { n: lastEvent.value })
                : lastEvent
                  ? t("hud.newDuel", { n: lastEvent.value })
                  : ""}
            </span>
          </div>

          {/* Alternador de idioma PT | EN */}
          <div
            role="group"
            aria-label={t("lang.aria")}
            className="flex items-center rounded-full bg-slate-100 p-1 dark:bg-slate-800"
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLocale(code)}
                aria-pressed={locale === code}
                lang={code === "pt" ? "pt-BR" : "en"}
                title={t(code === "pt" ? "lang.pt" : "lang.en")}
                className={`min-h-8 rounded-full px-2.5 text-[11px] font-extrabold transition-colors ${
                  locale === code
                    ? "bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950"
                    : "text-slate-600 hover:text-blue-700 dark:text-slate-300"
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? t("sfx.on") : t("sfx.off")}
            title={soundOn ? t("sfx.on") : t("sfx.off")}
            className={iconBtn}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-[#00A1E0]" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              toggleTheme();
              playSfx("clique");
            }}
            aria-label={
              mounted && theme === "dark" ? t("theme.toLight") : t("theme.toDark")
            }
            className={iconBtn}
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
