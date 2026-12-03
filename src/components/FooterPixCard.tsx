"use client";

import React, { useState } from "react";
import { Check, Copy, HeartHandshake } from "lucide-react";
import { COMMUNITY_CONFIG } from "@/config/community";
import { useI18n } from "@/i18n/I18nProvider";
import { formatGamificationText } from "@/i18n/gamificationStrings";
import { useProgress } from "@/gamification/ProgressProvider";

export async function copyPixKeyUniversal(key: string): Promise<boolean> {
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

export function FooterPixCard() {
  const { locale } = useI18n();
  const { triggerPixThanks } = useProgress();
  const [copied, setCopied] = useState(false);

  const ft = (key: string) => formatGamificationText(locale, key);

  const handleCopy = async () => {
    const ok = await copyPixKeyUniversal(COMMUNITY_CONFIG.pix.key);
    if (ok) {
      setCopied(true);
      triggerPixThanks();
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      aria-label={ft("pixTitle")}
      className="mx-auto mt-8 max-w-5xl px-4"
    >
      <div className="camis-surface-card flex flex-col justify-between gap-4 p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-extrabold text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300">
            <HeartHandshake className="h-3.5 w-3.5" />
            {ft("pixKicker")}
          </span>
          <h2 className="font-display tier-foil-title text-sm sm:text-base">
            {ft("pixTitle")}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {ft("pixDesc")}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:shrink-0 sm:items-end">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <code className="font-mono-code select-all rounded-full bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-rose-200 dark:ring-slate-700">
              {COMMUNITY_CONFIG.pix.key}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#E11D48] px-5 py-2 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-[#BE123C] active:scale-95 dark:bg-rose-500 dark:hover:bg-rose-600"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {ft("pixCopiedBtn")}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {ft("pixCopyBtn")}
                </>
              )}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? ft("toastPixCopied") : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
