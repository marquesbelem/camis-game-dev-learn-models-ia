"use client";

import React, { useState } from "react";
import { BookMarked, Check, Copy, ExternalLink, HeartHandshake } from "lucide-react";
import { COMMUNITY_CONFIG } from "@/config/community";
import { useI18n } from "@/i18n/I18nProvider";
import { useProgress } from "@/gamification/ProgressProvider";
import { copyPixKeyUniversal } from "./FooterPixCard";

const HIGHLIGHT_KEYS = [
  "community.bookHighlight1",
  "community.bookHighlight2",
  "community.bookHighlight3",
] as const;

export function CommunityView() {
  const { t } = useI18n();
  const { triggerPixThanks } = useProgress();
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = async () => {
    const ok = await copyPixKeyUniversal(COMMUNITY_CONFIG.pix.key);
    if (ok) {
      setCopiedPix(true);
      triggerPixThanks();
      setTimeout(() => setCopiedPix(false), 2600);
    } else {
      setCopiedPix(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-5">
        {/* Card Livro Recomendado (Link de Afiliado) */}
        <div className="camis-surface-card flex flex-col justify-between p-6 shadow-sm">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <BookMarked className="h-4 w-4" />
              {t("community.bookBadge")}
            </div>
            <h2 className="font-display tier-foil-title text-lg sm:text-xl">
              {t("community.bookTitle")}
            </h2>
            <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
              {t("community.bookSubtitle")}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {t("community.bookDescription")}
            </p>
            <ul className="space-y-1.5 pt-1 text-xs text-slate-700 dark:text-slate-300">
              {HIGHLIGHT_KEYS.map((key) => (
                <li key={key} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <a
              href={COMMUNITY_CONFIG.affiliateBook.affiliateUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:bg-slate-800 active:scale-95 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              <span>{t("community.bookCta")}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
