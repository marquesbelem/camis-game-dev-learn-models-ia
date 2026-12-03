"use client";

import React from "react";
import { useI18n } from "@/i18n/I18nProvider";

export function HomeIntro() {
  const { t } = useI18n();
  return (
    <div className="camis-surface-card mb-4 px-4 py-3.5 shadow-sm sm:px-5">
      <h1 className="font-display tier-foil-title text-base sm:text-xl">
        {t("home.title")}
      </h1>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
        {t("home.subtitle")}
      </p>
    </div>
  );
}
