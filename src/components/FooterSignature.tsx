"use client";

import React from "react";
import { COMMUNITY_CONFIG } from "@/config/community";
import { AppTab } from "./BottomNav";
import { useTheme } from "./ThemeProvider";

interface FooterSignatureProps {
  onNavigate?: (tab: AppTab) => void;
}

export function FooterSignature({ onNavigate }: FooterSignatureProps) {
  const { theme, mounted } = useTheme();

  return (
    <footer className="mx-auto mt-10 mb-24 max-w-5xl px-4 md:mb-10">
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:flex-row sm:text-left dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <img
            src={
              mounted && theme === "dark"
                ? "/brand/logo-branco-azul.png"
                : "/brand/logo-amarelo-azul.png"
            }
            alt="Logotipo Camis GameDev"
            className="h-10 w-auto shrink-0 object-contain sm:h-12 md:h-14"
          />
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Camis AI Quest • Plataforma Educacional Gratuita
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Progresso salvo localmente no seu navegador • Revisão livre sem perder conquistas
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("community")}
              className="rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-100 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60"
            >
              💛 Apoiar com Pix ou Livro Recomendado
            </button>
          )}
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Desenvolvido por{" "}
            <a
              href={COMMUNITY_CONFIG.authorLinks.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#00A1E0] underline decoration-[#00A1E0]/50 underline-offset-4 transition-colors hover:text-[#0082B8] dark:text-sky-400 dark:hover:text-sky-300"
            >
              {COMMUNITY_CONFIG.authorLinks.brandName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
