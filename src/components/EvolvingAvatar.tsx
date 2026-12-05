"use client";

import React from "react";
import { TIERS } from "@/gamification/gamificationConfig";
import { useTheme } from "./ThemeProvider";

export function MascotSvg({
  stage,
  className = "h-16 w-16",
  uid = "main",
}: {
  stage: number;
  className?: string;
  uid?: string;
}) {
  const safeStage = Math.max(0, Math.min(5, stage));
  const tier = TIERS[safeStage];
  const [c1, c2, c3] = tier.colors;
  const bodyRx = 18 + safeStage * 1.5;
  const gradId = `camisMGrad_${uid}_${safeStage}`;

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c3} />
          <stop offset="52%" stopColor={c2} />
          <stop offset="100%" stopColor={c1} />
        </linearGradient>
      </defs>
      <g>
        {safeStage >= 3 && (
          <>
            <path
              d="M12 22 L14 17 L16 22 L21 24 L16 26 L14 31 L12 26 L7 24 Z"
              fill={tier.spark}
            />
            <path
              d="M84 18 L85.5 14 L87 18 L91 19.5 L87 21 L85.5 25 L84 21 L80 19.5 Z"
              fill={c3}
            />
          </>
        )}
        {safeStage >= 4 && (
          <path
            d="M16 52 Q3 37 14 26 Q22 35 22 48 Z M84 52 Q97 37 86 26 Q78 35 78 48 Z"
            fill={c3}
            opacity="0.92"
          />
        )}
        {safeStage >= 3 ? (
          <path
            d="M26 22 L35 10 L50 20 L65 10 L74 22 Z"
            fill={c2}
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        ) : safeStage >= 1 ? (
          <>
            <line
              x1="50"
              y1="26"
              x2="50"
              y2="15"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="50"
              cy="13"
              r="4.5"
              fill={c3}
              stroke="#0F172A"
              strokeWidth="2"
            />
          </>
        ) : null}

        <rect
          x="20"
          y="26"
          width="60"
          height="58"
          rx={bodyRx}
          fill={`url(#${gradId})`}
          stroke="#0F172A"
          strokeWidth="2.4"
        />
        <path
          d="M27 32 Q50 28 73 32"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {safeStage >= 2 ? (
          <>
            <rect
              x="28"
              y="40"
              width="44"
              height="14"
              rx="7"
              fill="#0F172A"
              opacity="0.9"
            />
            <circle cx="39" cy="47" r="3.6" fill={tier.spark} />
            <circle cx="61" cy="47" r="3.6" fill={tier.spark} />
          </>
        ) : (
          <>
            <circle cx="38" cy="46" r="5" fill="#0F172A" />
            <circle cx="62" cy="46" r="5" fill="#0F172A" />
            <circle cx="39.5" cy="44.5" r="1.6" fill="#fff" />
            <circle cx="63.5" cy="44.5" r="1.6" fill="#fff" />
          </>
        )}
        <path
          d="M38 64 Q50 73 62 64"
          stroke="#0F172A"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        <text
          x="50"
          y="79"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#FFFFFF"
        >
          {tier.emblemGlyph}
        </text>
      </g>
    </svg>
  );
}

export function EvolvingAvatar({
  tierIndex,
  hasAura = false,
  auraRank,
  size = "lg",
  onClick,
  ariaLabel,
  title,
  ariaExpanded,
  ariaControls,
  isActive = false,
}: {
  tierIndex: number;
  hasAura?: boolean;
  auraRank?: 0 | 1 | 2;
  size?: "sm" | "md" | "lg";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  title?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  isActive?: boolean;
}) {
  const { theme, mounted } = useTheme();
  const safeTier = Math.max(0, Math.min(5, tierIndex));
  const tier = TIERS[safeTier];
  const isDark = mounted && theme === "dark";
  const symbolSrc = isDark ? tier.symbolDark : tier.symbol;
  const effectiveAuraRank = auraRank ?? (hasAura ? 1 : 0);

  const boxSize =
    size === "sm"
      ? "h-10 w-10"
      : size === "md"
        ? "h-16 w-16"
        : "h-24 w-24 sm:h-28 sm:w-28";

  const mascotSize =
    size === "sm"
      ? "h-7 w-7"
      : size === "md"
        ? "h-12 w-12"
        : "h-16 w-16 sm:h-20 sm:w-20";

  const badgeSize =
    size === "sm"
      ? "h-4 w-4 -bottom-0.5 -right-0.5"
      : size === "md"
        ? "h-6 w-6 -bottom-1 -right-1"
        : "h-8 w-8 -bottom-1 -right-1";

  const content = (
    <div className={`relative flex items-center justify-center ${boxSize}`}>
      {/* Anel de Aura Orbital (Slot Conquista) */}
      {effectiveAuraRank >= 1 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-dashed opacity-75"
          style={{
            borderColor: tier.colors[1],
            boxShadow:
              effectiveAuraRank >= 2 ? `0 0 14px ${tier.glowStrong}` : undefined,
          }}
        />
      )}
      {effectiveAuraRank >= 2 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2.5 rounded-full border opacity-55"
          style={{ borderColor: tier.spark }}
        />
      )}

      {/* Moldura Progressiva (Conic no Lendário) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${
          safeTier === 5 ? "avatar-ring-legend p-[3px]" : "p-[2.5px]"
        }`}
        style={
          safeTier === 5
            ? undefined
            : {
                background: `linear-gradient(135deg, ${tier.colors[0]}, ${tier.colors[1]}, ${tier.colors[2]})`,
                boxShadow:
                  safeTier >= 1 ? `0 0 18px ${tier.glow}` : undefined,
              }
        }
      >
        <span className="block h-full w-full rounded-full bg-white dark:bg-slate-900" />
      </span>

      {/* Mascote SVG */}
      <div className="relative z-10 flex items-center justify-center">
        <MascotSvg
          stage={safeTier}
          className={mascotSize}
          uid={`av_${size}`}
        />
      </div>

      {/* Insígnia Oficial da Marca */}
      <span
        aria-hidden="true"
        className={`absolute z-20 flex items-center justify-center rounded-full border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-900 ${badgeSize}`}
      >
        <img
          src={symbolSrc}
          alt=""
          className="h-full w-full object-contain"
        />
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        className={`group relative shrink-0 cursor-pointer rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
          isActive
            ? "ring-2 ring-[#E11D48] ring-offset-2 ring-offset-white dark:ring-rose-400 dark:ring-offset-slate-950"
            : ""
        }`}
      >
        {content}
      </button>
    );
  }

  return <div className="relative shrink-0">{content}</div>;
}
