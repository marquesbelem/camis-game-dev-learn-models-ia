"use client";

import React, { useState } from "react";
import {
  Award,
  BookMarked,
  Check,
  Copy,
  ExternalLink,
  HeartHandshake,
  Lock,
  RotateCcw,
} from "lucide-react";
import { COMMUNITY_CONFIG } from "@/config/community";
import { BADGES_DATA } from "@/data/badgesData";
import { PlayerProgress } from "@/types/game";

interface CommunityViewProps {
  progress: PlayerProgress;
  onResetProgress: () => void;
}

export function CommunityView({ progress, onResetProgress }: CommunityViewProps) {
  const [copiedPix, setCopiedPix] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(COMMUNITY_CONFIG.pix.key);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2600);
    } catch {
      setCopiedPix(false);
    }
  };

  return (
    <section className="space-y-6">
      {/* Grid Apoio Pix + Livro Afiliado */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Card Pix */}
        <div className="flex flex-col justify-between rounded-3xl border border-blue-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-blue-700 dark:bg-sky-950/60 dark:text-sky-300">
              <HeartHandshake className="h-4 w-4" />
              Projeto Aberto & Gratuito
            </div>
            <h1 className="font-display text-lg text-slate-900 sm:text-xl dark:text-white">
              Apoie com qualquer valor via Pix
            </h1>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {COMMUNITY_CONFIG.pix.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {COMMUNITY_CONFIG.pix.suggestedAmounts.map((amount) => (
                <span
                  key={amount}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {amount}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Chave ({COMMUNITY_CONFIG.pix.keyType})</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {COMMUNITY_CONFIG.pix.recipientName}
              </span>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <code className="font-mono-code flex-1 truncate rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-700">
                {COMMUNITY_CONFIG.pix.key}
              </code>
              <button
                type="button"
                onClick={handleCopyPix}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-95 dark:bg-sky-500 dark:text-slate-950"
              >
                {copiedPix ? (
                  <>
                    <Check className="h-4 w-4" />
                    Chave Copiada!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar Pix
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Card Livro Recomendado (Link de Afiliado) */}
        <div className="flex flex-col justify-between rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/70 via-white to-blue-50/50 p-6 shadow-sm dark:border-amber-900/40 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <BookMarked className="h-4 w-4" />
              Leitura Recomendada (Afiliado)
            </div>
            <h2 className="font-display text-lg text-slate-900 sm:text-xl dark:text-white">
              {COMMUNITY_CONFIG.affiliateBook.title}
            </h2>
            <p className="text-xs font-bold text-blue-700 dark:text-sky-400">
              {COMMUNITY_CONFIG.affiliateBook.subtitle}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {COMMUNITY_CONFIG.affiliateBook.description}
            </p>
            <ul className="space-y-1.5 pt-1 text-xs text-slate-700 dark:text-slate-300">
              {COMMUNITY_CONFIG.affiliateBook.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <a
              href={COMMUNITY_CONFIG.affiliateBook.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:bg-slate-800 active:scale-95 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              <span>{COMMUNITY_CONFIG.affiliateBook.ctaLabel}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Mural de Troféus / Conquistas */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-blue-600 dark:text-sky-400" />
            <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
              Mural de Conquistas ({progress.unlockedBadges.length}/{BADGES_DATA.length})
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES_DATA.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3 rounded-2xl border p-4 transition-all ${
                  unlocked
                    ? "border-blue-200 bg-blue-50/50 dark:border-sky-800/60 dark:bg-sky-950/25"
                    : "border-slate-200 bg-slate-50/70 opacity-60 grayscale dark:border-slate-800 dark:bg-slate-950/40"
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
                  <img
                    src={badge.symbolPath}
                    alt={badge.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-extrabold uppercase text-blue-600 dark:text-sky-400">
                      {badge.archetype}
                    </span>
                    {!unlocked && <Lock className="h-3 w-3 text-slate-400" />}
                  </div>
                  <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {badge.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Área de Gerenciamento do Progresso Local */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
        <p className="text-slate-600 dark:text-slate-400">
          Seu progresso é salvo automaticamente neste navegador (<code className="font-mono-code">localStorage</code>).
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 font-bold text-slate-700 hover:bg-rose-50 hover:text-rose-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar Progresso
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[40px] rounded-full bg-rose-600 px-4 py-2 font-bold text-white"
            >
              Confirmar Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[40px] rounded-full bg-slate-200 px-4 py-2 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
