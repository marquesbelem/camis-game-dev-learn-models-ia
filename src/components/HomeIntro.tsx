"use client";

import React from "react";
import { useI18n } from "@/i18n/I18nProvider";

export function HomeIntro() {
  const { t } = useI18n();
  return (
    <div className="mb-4 rounded-3xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm sm:px-5 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-base text-slate-900 sm:text-xl dark:text-white">
        {t("home.title")}
      </h1>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
        {t("home.subtitle")}
      </p>
    </div>
  );
}
