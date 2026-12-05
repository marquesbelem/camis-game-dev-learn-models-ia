"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";
import { ArenaPopupModal } from "@/components/ArenaPopupModal";
import { useProgress } from "@/gamification/ProgressProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { CODEX_STRINGS } from "@/i18n/codexStrings";
import { playTapSfx } from "@/utils/soundEffects";

export function HomeIntro() {
  const { t, locale } = useI18n();
  const { registerDeepRead } = useProgress();
  const [guideOpen, setGuideOpen] = useState(false);
  const s = CODEX_STRINGS[locale];
  const bullets = t("home.quickGuideBullets").split("|");

  return (
    <>
      <div className="camis-surface-card mb-3 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 shadow-sm sm:px-5">
        <h1 className="font-display tier-foil-title text-sm sm:text-lg">
          {t("home.title")}
        </h1>

        <button
          type="button"
          onClick={(e) => {
            playTapSfx();
            registerDeepRead("guide:models-intro", e.currentTarget);
            setGuideOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-extrabold text-[#BE123C] transition-all hover:bg-rose-100 active:scale-95 dark:bg-rose-950/60 dark:text-rose-200 dark:hover:bg-rose-900/70"
        >
          <Info className="h-3.5 w-3.5" />
          <span>{t("home.quickGuideBtn")}</span>
        </button>
      </div>

      <ArenaPopupModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        title={t("home.quickGuideTitle")}
        badge={s.arenaBadgeModels}
        accentColor="crimson"
        closeLabel={s.close}
      >
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
            {t("home.subtitle")}
          </p>
          <ul className="space-y-2">
            {bullets.map((item) => (
              <li
                key={item}
                className="camis-subcard rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
              >
                ⚔️ {item}
              </li>
            ))}
          </ul>
        </div>
      </ArenaPopupModal>
    </>
  );
}
