"use client";

import React, { useState } from "react";
import {
  BookMarked,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  HeartHandshake,
} from "lucide-react";
import { ArenaPopupModal } from "@/components/ArenaPopupModal";
import { COMMUNITY_CONFIG } from "@/config/community";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { useProgress } from "@/gamification/ProgressProvider";
import { playTapSfx } from "@/utils/soundEffects";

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
  const { triggerPixThanks, registerDeepRead } = useProgress();
  const [copiedPix, setCopiedPix] = useState(false);
  const [pixModalOpen, setPixModalOpen] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);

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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-extrabold text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300">
                <HeartHandshake className="h-4 w-4" />
                {t("community.badge")}
              </div>
              <button
                type="button"
                onClick={() => {
                  playTapSfx();
                  setPixModalOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold text-slate-700 transition-colors hover:bg-rose-50 hover:text-[#BE123C] dark:bg-slate-800 dark:text-slate-200"
              >
                <FileText className="h-3 w-3" />
                <span>{t("community.moreDetailsBtn")}</span>
              </button>
            </div>
            <h1 className="font-display tier-foil-title text-lg sm:text-xl">
              {t("community.title")}
            </h1>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {t("community.pixShort")}
            </p>
          </div>

          <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                {t("community.keyLabel", { type: t("community.keyType") })}
              </span>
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
              {copiedPix
                ? formatGamificationText(locale, "toastPixCopied")
                : ""}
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

            <button
              type="button"
              onClick={(e) => {
                playTapSfx();
                registerDeepRead("community:book-details", e.currentTarget);
                setBookModalOpen(true);
              }}
              className="camis-subcard mt-1 flex w-full items-center justify-between gap-2 rounded-2xl border border-amber-200/80 bg-amber-50/50 px-4 py-3 text-left text-xs font-extrabold text-amber-900 transition-colors hover:bg-amber-100/70 active:scale-[0.99] dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0" />
                {t("community.bookHighlightsBtn")}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800 ring-1 ring-amber-200 dark:bg-slate-900 dark:text-amber-300 dark:ring-amber-800">
                +3
              </span>
            </button>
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

      {/* Popup Detalhes do Pix */}
      <ArenaPopupModal
        open={pixModalOpen}
        onClose={() => setPixModalOpen(false)}
        title={t("community.title")}
        badge={t("community.badge")}
        accentColor="crimson"
        closeLabel={t("community.closeModal")}
      >
        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {t("community.pixDescription")}
        </p>
      </ArenaPopupModal>

      {/* Popup Detalhes e Tópicos do Livro */}
      <ArenaPopupModal
        open={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        title={t("community.bookTitle")}
        badge={t("community.bookBadge")}
        accentColor="amber"
        closeLabel={t("community.closeModal")}
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
            {t("community.bookDescription")}
          </p>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
            {HIGHLIGHT_KEYS.map((key) => (
              <li
                key={key}
                className="flex items-center gap-2 rounded-xl bg-amber-50/60 px-3 py-2 font-semibold dark:bg-amber-950/25"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
          <a
            href={COMMUNITY_CONFIG.affiliateBook.affiliateUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            <span>{t("community.bookCta")}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </ArenaPopupModal>
    </section>
  );
}
