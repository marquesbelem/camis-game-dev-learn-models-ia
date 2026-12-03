"use client";

import React, { useState } from "react";
import { BookMarked, Check, Copy, ExternalLink, HeartHandshake } from "lucide-react";
import { COMMUNITY_CONFIG } from "@/config/community";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { useProgress } from "@/gamification/ProgressProvider";

async function copyPixKeyUniversal(key: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(key);
      return true;
    } catch {
      // fallback abaixo
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = key;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

const HIGHLIGHT_KEYS = [
  "community.bookHighlight1",
  "community.bookHighlight2",
  "community.bookHighlight3",
] as const;

export function CommunityView() {
  const { t, locale } = useI18n();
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
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Card Pix */}
        <div className="camis-surface-card flex flex-col justify-between p-6 shadow-sm">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-extrabold text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300">
              <HeartHandshake className="h-4 w-4" />
              {t("community.badge")}
            </div>
            <h1 className="font-display tier-foil-title text-lg sm:text-xl">
              {t("community.title")}
            </h1>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {t("community.pixDescription")}
            </p>
          </div>

          <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{t("community.keyLabel", { type: t("community.keyType") })}</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {COMMUNITY_CONFIG.pix.recipientName}
              </span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <code className="font-mono-code select-all flex-1 truncate rounded-full bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-rose-200 dark:ring-slate-700">
                {COMMUNITY_CONFIG.pix.key}
              </code>
              <button
                type="button"
                onClick={handleCopyPix}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-[#BE123C] active:scale-95 dark:bg-rose-500 dark:hover:bg-rose-600"
              >
                {copiedPix ? (
                  <>
                    <Check className="h-4 w-4" />
                    {t("community.copied")}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {t("community.copy")}
                  </>
                )}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copiedPix ? formatGamificationText(locale, "toastPixCopied") : ""}
            </span>
          </div>
        </div>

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
