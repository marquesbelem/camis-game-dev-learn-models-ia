"use client";

import React from "react";
import { Cpu, FlaskConical, HeartHandshake, Swords } from "lucide-react";

export type AppTab = "models" | "concepts" | "simulator" | "community";

interface BottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
}

const NAV_ITEMS: Array<{
  id: AppTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "models",
    label: "Modelos VS",
    mobileLabel: "Modelos",
    icon: Swords,
  },
  {
    id: "concepts",
    label: "Conceitos VS",
    mobileLabel: "Conceitos",
    icon: Cpu,
  },
  {
    id: "simulator",
    label: "Simulador",
    mobileLabel: "Simulador",
    icon: FlaskConical,
  },
  {
    id: "community",
    label: "Apoie & Livro",
    mobileLabel: "Apoie",
    icon: HeartHandshake,
  },
];

export function BottomNav({ activeTab, onChangeTab }: BottomNavProps) {
  return (
    <>
      {/* Navegação Desktop (Pills horizontais) */}
      <nav
        aria-label="Navegação principal"
        className="mx-auto mt-4 hidden max-w-5xl items-center justify-center gap-2 px-6 md:flex"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all active:scale-95 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25 dark:bg-sky-500 dark:text-slate-950"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Navegação Mobile-First Fixa Inferior */}
      <nav
        aria-label="Navegação mobile"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-3xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/50"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-bold transition-all active:scale-95 ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
