"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, FlaskConical, HeartHandshake, Swords } from "lucide-react";
import { getDuelBySlug } from "@/data/seoData";
import { playTapSfx } from "@/utils/soundEffects";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/dictionaries";

export type AppTab = "models" | "concepts" | "simulator" | "community";

const NAV_ITEMS: Array<{
  id: AppTab;
  href: string;
  label: TranslationKey;
  mobileLabel: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "models",
    href: "/",
    label: "nav.models",
    mobileLabel: "nav.modelsShort",
    icon: Swords,
  },
  {
    id: "concepts",
    href: "/conceitos",
    label: "nav.concepts",
    mobileLabel: "nav.conceptsShort",
    icon: Cpu,
  },
  {
    id: "simulator",
    href: "/simulador",
    label: "nav.simulator",
    mobileLabel: "nav.simulatorShort",
    icon: FlaskConical,
  },
  {
    id: "community",
    href: "/apoie",
    label: "nav.support",
    mobileLabel: "nav.supportShort",
    icon: HeartHandshake,
  },
];

export function BottomNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const duelSlug = pathname.startsWith("/duelo/")
    ? pathname.slice("/duelo/".length).split("/")[0]
    : null;
  const activeDuelKind = duelSlug ? getDuelBySlug(duelSlug)?.kind : undefined;

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.href === "/") {
      return pathname === "/" || activeDuelKind === "models";
    }
    if (item.href === "/conceitos") {
      return (
        pathname === "/conceitos" ||
        pathname.startsWith("/conceitos/") ||
        activeDuelKind === "concepts"
      );
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  return (
    <>
      {/* Navegação Desktop (Pills horizontais) */}
      <nav
        aria-label={t("nav.aria")}
        className="mx-auto mt-4 hidden max-w-5xl items-center justify-center gap-2 px-6 md:flex"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(item);
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => playTapSfx()}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all active:scale-95 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25 dark:bg-sky-500 dark:text-slate-950"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t(item.label)}</span>
            </Link>
          );
        })}
      </nav>

      {/* Navegação Mobile-First Fixa Inferior */}
      <nav
        aria-label={t("nav.ariaMobile")}
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-3xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/50"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(item);
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => playTapSfx()}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-bold transition-all active:scale-95 ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                  : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t(item.mobileLabel)}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
