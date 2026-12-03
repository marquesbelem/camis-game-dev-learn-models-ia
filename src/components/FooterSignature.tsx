"use client";

import React from "react";
import Link from "next/link";
import { COMMUNITY_CONFIG } from "@/config/community";
import { useTheme } from "./ThemeProvider";
import { useI18n } from "@/i18n/I18nProvider";
import { FooterPixCard } from "./FooterPixCard";

export function FooterSignature() {
  const { theme, mounted } = useTheme();
  const { t } = useI18n();

  return (
    <>
      <FooterPixCard />
      <footer className="relative z-10 mx-auto mt-4 mb-24 max-w-5xl px-4 md:mb-10">
        <div className="camis-surface-card flex flex-col items-center justify-between gap-4 p-5 text-center shadow-sm sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <img
              src={
                mounted && theme === "dark"
                  ? "/brand/logo-branco.png"
                  : "/brand/logo-preto.png"
              }
              alt={t("footer.logoAlt")}
              className="h-10 w-auto shrink-0 object-contain sm:h-12 md:h-14"
            />
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {t("footer.title")}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t("footer.subtitle")}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <Link
              href="/apoie"
              className="rounded-full bg-rose-50 px-4 py-1.5 text-xs font-bold text-[#BE123C] transition-colors hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/60"
            >
              {t("footer.support")}
            </Link>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t("footer.developedBy")}{" "}
              <a
                href={COMMUNITY_CONFIG.authorLinks.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#E11D48] underline decoration-[#E11D48]/50 underline-offset-4 transition-colors hover:text-[#BE123C] dark:text-rose-400 dark:hover:text-rose-300"
              >
                {COMMUNITY_CONFIG.authorLinks.brandName}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
