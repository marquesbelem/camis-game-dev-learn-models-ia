"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Lock, Moon, Sparkles, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/dictionaries";
import { useProgress, XP_PER_LEVEL } from "@/gamification/ProgressProvider";
import { TIERS } from "@/gamification/gamificationConfig";
import { isSfxEnabled, playSfx, setSfxEnabled } from "@/utils/soundEffects";
import { EvolvingAvatar } from "./EvolvingAvatar";

const LOCALES: Locale[] = ["pt", "en"];

export function HeaderHUD() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const {
    level,
    xpInLevel,
    tierIndex,
    isXpLocked,
    streak,
    lastEvent,
    cursorFx,
    toggleCursorFx,
    bestBySlot,
    deckOpen,
    setDeckOpen,
    setDeckExpanded,
  } = useProgress();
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

  const handleToggleAvatarCard = () => {
    const next = !deckOpen;
    setDeckOpen(next);
    if (next && typeof window !== "undefined" && window.scrollY > 80) {
      requestAnimationFrame(() => {
        document
          .getElementById("camis-rpg-deck")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const handleFocusDeck = () => {
    setDeckOpen(true, true);
    setDeckExpanded(true);
    requestAnimationFrame(() => {
      const el = document.getElementById("camis-rpg-deck");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-rose-100 hover:text-[#BE123C] active:scale-95 dark:bg-slate-800 dark:text-rose-300 dark:hover:bg-slate-700";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Marca Camis GameDev + Avatar clicável */}
        <div className="flex items-center gap-2.5 py-1">
          <EvolvingAvatar
            tierIndex={tierIndex}
            auraRank={bestBySlot.aura?.rank ?? 0}
            size="sm"
            onClick={handleToggleAvatarCard}
            ariaLabel={
              deckOpen ? t("hud.hideAvatarCard") : t("hud.showAvatarCard")
            }
            title={deckOpen ? t("hud.hideAvatarCard") : t("hud.showAvatarCard")}
            ariaExpanded={deckOpen}
            ariaControls="camis-rpg-deck"
            isActive={deckOpen}
          />
          <Link
            href="/"
            className="leading-tight transition-opacity hover:opacity-85"
          >
            <span className="font-display tier-foil-title block text-xs tracking-wide sm:text-sm">
              {t("brand.name")}
            </span>
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:block dark:text-slate-400">
              {t("header.tagline")}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* HUD de gamificação: nível, XP, tier e sequência */}
          <button
            type="button"
            onClick={handleFocusDeck}
            title={isXpLocked ? t("hud.xpPaused") : t("hud.rpgPanel")}
            className="camis-surface-card hidden items-center gap-2 rounded-full! px-3 py-1.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:text-[#BE123C] min-[460px]:flex dark:text-slate-200"
            aria-live="polite"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: TIERS[tierIndex].colors[1] }}
            />
            <span>
              {t("hud.level")} {level}
            </span>
            {isXpLocked && (
              <Lock className="h-3 w-3 text-amber-600 dark:text-amber-400" />
            )}
            <div
              role="progressbar"
              aria-label={t("hud.progressAria")}
              aria-valuemin={0}
              aria-valuemax={XP_PER_LEVEL}
              aria-valuenow={xpInLevel}
              className="h-2 w-14 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700"
            >
              <div
                className="xp-bar-fill h-full rounded-full"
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
          </button>

          {/* Toggle Mini-Avatares no cursor */}
          <button
            type="button"
            onClick={toggleCursorFx}
            aria-pressed={cursorFx}
            aria-label={cursorFx ? t("hud.cursorOn") : t("hud.cursorOff")}
            title={cursorFx ? t("hud.cursorOn") : t("hud.cursorOff")}
            className={`hidden h-10 w-10 items-center justify-center rounded-full transition-colors sm:flex ${
              cursorFx
                ? "bg-rose-50 text-[#E11D48] dark:bg-rose-950/60 dark:text-rose-300"
                : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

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
                    ? "bg-[#E11D48] text-white dark:bg-rose-500 dark:text-white"
                    : "text-slate-600 hover:text-[#BE123C] dark:text-slate-300"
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
              <Volume2 className="h-4 w-4 text-[#E11D48] dark:text-rose-400" />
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
