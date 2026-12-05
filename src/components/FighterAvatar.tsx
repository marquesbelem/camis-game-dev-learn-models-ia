"use client";

import React from "react";
import { ConceptId, ModelId } from "@/types/game";

const SIZE_CLASSES = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-14 w-14 sm:h-16 sm:w-16",
  xl: "h-16 w-16 sm:h-20 sm:w-20",
};

interface ModelAvatarProps {
  modelId: ModelId;
  size?: "sm" | "md" | "lg" | "xl";
  flip?: boolean;
}

export function ModelAvatar({
  modelId,
  size = "md",
  flip = false,
}: ModelAvatarProps) {
  const isClaude = modelId.startsWith("claude-");
  const isPurple =
    modelId === "gemini-4-argon" || modelId === "antigravity-orchestrator";

  const bgClass = isClaude
    ? "bg-gradient-to-br from-amber-100 to-orange-200 ring-amber-300 dark:from-amber-950/80 dark:to-orange-950/70 dark:ring-amber-700/60"
    : isPurple
    ? "bg-gradient-to-br from-purple-100 to-sky-100 ring-purple-300 dark:from-purple-950/80 dark:to-sky-950/70 dark:ring-purple-700/60"
    : "bg-gradient-to-br from-[#dff4fc] to-sky-200 ring-[#00A1E0]/40 dark:from-[#053750] dark:to-slate-900 dark:ring-sky-500/40";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl p-1.5 shadow-sm ring-2 ${bgClass} ${SIZE_CLASSES[size]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        className={`h-full w-full ${flip ? "-scale-x-100" : ""}`}
      >
        {modelId === "claude-haiku" && (
          <>
            {/* Ninja Velocista Haiku */}
            <path
              d="M10 26 L22 22 L20 30 Z"
              fill="#F59E0B"
            />
            <rect x="18" y="16" width="30" height="32" rx="12" fill="#D97706" />
            <rect x="22" y="25" width="24" height="10" rx="5" fill="#0F172A" />
            <path d="M27 30 L35 28 M39 28 L43 30" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
            <path d="M36 42 L42 36 L39 42 L44 42 L37 50 L39 44 Z" fill="#FDE047" />
          </>
        )}

        {modelId === "claude-sonnet" && (
          <>
            {/* Engenheiro Tático Sonnet */}
            <rect x="12" y="26" width="6" height="14" rx="3" fill="#B45309" />
            <rect x="46" y="26" width="6" height="14" rx="3" fill="#B45309" />
            <rect x="16" y="16" width="32" height="34" rx="13" fill="#F59E0B" />
            <rect x="21" y="23" width="22" height="13" rx="6" fill="#0F172A" />
            <circle cx="27" cy="29.5" r="2.8" fill="#FDE047" />
            <circle cx="37" cy="29.5" r="2.8" fill="#FDE047" />
            <text x="32" y="46" textAnchor="middle" fontSize="9" fontWeight="900" fill="#78350F">
              {"{ }"}
            </text>
          </>
        )}

        {modelId === "claude-opus" && (
          <>
            {/* Grão-Mestre Arquiteto Opus */}
            <polygon points="32,6 38,15 26,15" fill="#FDE047" />
            <polygon points="20,10 25,16 17,18" fill="#F59E0B" />
            <polygon points="44,10 47,18 39,16" fill="#F59E0B" />
            <rect x="14" y="17" width="36" height="34" rx="12" fill="#B45309" />
            <rect x="19" y="24" width="26" height="13" rx="6" fill="#0F172A" />
            <rect x="23" y="29" width="7" height="3.5" rx="1.5" fill="#FDE047" />
            <rect x="34" y="29" width="7" height="3.5" rx="1.5" fill="#FDE047" />
            <rect x="24" y="42" width="16" height="3.5" rx="1.75" fill="#FDE047" />
          </>
        )}

        {modelId === "gemini-flash-lite" && (
          <>
            {/* Drone Supersônico Flash-Lite */}
            <polygon points="8,30 20,24 20,38" fill="#38BDF8" />
            <polygon points="56,30 44,24 44,38" fill="#38BDF8" />
            <circle cx="32" cy="32" r="15" fill="#00A1E0" />
            <circle cx="32" cy="32" r="8" fill="#0F172A" />
            <polygon points="33,26 28,33 32,33 30,39 37,31 33,31" fill="#FFA300" />
          </>
        )}

        {modelId === "gemini-flash" && (
          <>
            {/* Velocista Multimodal Flash */}
            <rect x="16" y="16" width="32" height="32" rx="14" fill="#00A1E0" />
            <rect x="20" y="22" width="24" height="16" rx="7" fill="#0F172A" />
            <circle cx="28" cy="30" r="4.5" fill="#38BDF8" />
            <circle cx="28" cy="30" r="2" fill="#FFFFFF" />
            <polygon points="36,25 43,30 36,35" fill="#FFA300" />
            <rect x="24" y="42" width="16" height="3" rx="1.5" fill="#E0F2FE" />
          </>
        )}

        {modelId === "gemini-pro" && (
          <>
            {/* Titã Orbital 1M+ Pro */}
            <ellipse
              cx="32"
              cy="34"
              rx="25"
              ry="8"
              fill="none"
              stroke="#FFA300"
              strokeWidth="3"
              transform="rotate(-14 32 34)"
            />
            <rect x="16" y="15" width="32" height="34" rx="13" fill="#036994" />
            <rect x="21" y="23" width="22" height="12" rx="6" fill="#0F172A" />
            <circle cx="27" cy="29" r="3" fill="#38BDF8" />
            <circle cx="37" cy="29" r="3" fill="#38BDF8" />
            <circle cx="32" cy="11" r="4" fill="#38BDF8" />
          </>
        )}

        {modelId === "gemini-4-hydrogen" && (
          <>
            {/* Elemental H1 */}
            <circle
              cx="32"
              cy="32"
              r="22"
              fill="none"
              stroke="#00A1E0"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <circle cx="51" cy="20" r="4" fill="#FFA300" />
            <circle cx="32" cy="32" r="14" fill="#00A1E0" />
            <text x="32" y="36" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">
              H₁
            </text>
          </>
        )}

        {modelId === "gemini-4-neon" && (
          <>
            {/* Cyber Ne10 Neon */}
            <rect x="14" y="14" width="36" height="36" rx="14" fill="#0F172A" stroke="#00A1E0" strokeWidth="3" />
            <rect x="20" y="23" width="24" height="11" rx="5.5" fill="#00A1E0" />
            <circle cx="27" cy="28.5" r="2.5" fill="#FFFFFF" />
            <circle cx="37" cy="28.5" r="2.5" fill="#FFFFFF" />
            <rect x="22" y="39" width="20" height="4" rx="2" fill="#6129E0" />
            <circle cx="32" cy="9" r="3.5" fill="#FFA300" />
          </>
        )}

        {modelId === "gemini-4-carbon" && (
          <>
            {/* Colosso C6 Diamante */}
            <polygon
              points="32,8 52,22 45,49 19,49 12,22"
              fill="#0F172A"
              stroke="#00A1E0"
              strokeWidth="3"
            />
            <polygon points="32,14 44,24 39,42 25,42 20,24" fill="#0082B8" />
            <rect x="23" y="25" width="18" height="7" rx="3.5" fill="#0F172A" />
            <circle cx="28" cy="28.5" r="2" fill="#38BDF8" />
            <circle cx="36" cy="28.5" r="2" fill="#38BDF8" />
          </>
        )}

        {modelId === "gemini-4-argon" && (
          <>
            {/* Sentinela Ar18 Escudo */}
            <path
              d="M32 8 L50 16 V32 C50 43 41 51 32 55 C23 51 14 43 14 32 V16 Z"
              fill="#6129E0"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <rect x="21" y="25" width="22" height="9" rx="4.5" fill="#0F172A" />
            <circle cx="27" cy="29.5" r="2.3" fill="#FFA300" />
            <circle cx="37" cy="29.5" r="2.3" fill="#FFA300" />
            <path d="M27 42 L31 46 L38 38" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        )}

        {modelId === "antigravity-orchestrator" && (
          <>
            {/* Maestro Dual-Core Orchestrator */}
            <polygon points="24,8 29,14 19,14" fill="#FFA300" />
            <circle cx="24" cy="27" r="11" fill="#6129E0" />
            <circle cx="24" cy="27" r="4" fill="#FFA300" />
            <circle cx="42" cy="39" r="11" fill="#00A1E0" />
            <polygon points="43,33 38,40 42,40 40,45 46,38 42,38" fill="#FFFFFF" />
            <path d="M31 24 Q39 24 41 30" stroke="#FFA300" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        )}
      </svg>
    </div>
  );
}

interface ConceptAvatarProps {
  conceptId: ConceptId;
  size?: "sm" | "md" | "lg" | "xl";
}

export function ConceptAvatar({ conceptId, size = "md" }: ConceptAvatarProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 via-white to-[#dff4fc] p-1.5 shadow-sm ring-2 ring-[#6129E0]/35 dark:from-[#24164A] dark:via-slate-900 dark:to-[#053750] dark:ring-[#6129E0]/60 ${SIZE_CLASSES[size]}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full">
        {conceptId === "machine-learning" && (
          <>
            {/* Oráculo de Dados */}
            <rect x="14" y="34" width="8" height="16" rx="3" fill="#6129E0" />
            <rect x="28" y="25" width="8" height="25" rx="3" fill="#00A1E0" />
            <rect x="42" y="15" width="8" height="35" rx="3" fill="#FFA300" />
            <path
              d="M14 27 L28 19 L46 11"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="46" cy="11" r="3.5" fill="#FFA300" />
          </>
        )}

        {conceptId === "pln" && (
          <>
            {/* Constelação Semântica */}
            <path
              d="M12 18 H44 A6 6 0 0 1 50 24 V38 A6 6 0 0 1 44 44 H26 L16 52 V44 H12 A6 6 0 0 1 6 38 V24 A6 6 0 0 1 12 18 Z"
              fill="#6129E0"
            />
            <circle cx="20" cy="31" r="3.5" fill="#FFA300" />
            <circle cx="31" cy="25" r="3.5" fill="#38BDF8" />
            <circle cx="39" cy="34" r="3.5" fill="#FFFFFF" />
            <path
              d="M20 31 L31 25 L39 34"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              fill="none"
            />
          </>
        )}

        {conceptId === "gen-ai-llms" && (
          <>
            {/* Forja Criativa de Tokens */}
            <path
              d="M32 8 L37 25 L54 30 L37 35 L32 52 L27 35 L10 30 L27 25 Z"
              fill="#00A1E0"
            />
            <circle cx="32" cy="30" r="7" fill="#0F172A" />
            <circle cx="32" cy="30" r="3.5" fill="#FFA300" />
            <circle cx="49" cy="15" r="3.5" fill="#6129E0" />
            <circle cx="15" cy="46" r="3" fill="#FFA300" />
          </>
        )}

        {conceptId === "rag" && (
          <>
            {/* Guardião Bibliotecário Vetorial */}
            <path
              d="M10 18 Q21 14 32 20 Q43 14 54 18 V46 Q43 42 32 48 Q21 42 10 46 Z"
              fill="#00A1E0"
            />
            <line x1="32" y1="20" x2="32" y2="48" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="40" cy="30" r="9" fill="#0F172A" stroke="#FFA300" strokeWidth="3" />
            <line x1="46" y1="36" x2="54" y2="44" stroke="#FFA300" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {conceptId === "ai-agents" && (
          <>
            {/* Autômato Multi-Braços */}
            <circle cx="32" cy="32" r="14" fill="#6129E0" />
            <rect x="23" y="26" width="18" height="11" rx="5" fill="#0F172A" />
            <circle cx="28" cy="31.5" r="2.2" fill="#38BDF8" />
            <circle cx="36" cy="31.5" r="2.2" fill="#38BDF8" />
            <path d="M10 22 L19 28 M54 22 L45 28 M12 44 L20 38 M52 44 L44 38" stroke="#FFA300" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="10" cy="22" r="3.5" fill="#00A1E0" />
            <circle cx="54" cy="22" r="3.5" fill="#00A1E0" />
          </>
        )}
      </svg>
    </div>
  );
}

interface VictoryCrownProps {
  wins: number;
  isLeading: boolean;
  align?: "left" | "right";
}

export function VictoryCrown({
  wins,
  isLeading,
  align = "left",
}: VictoryCrownProps) {
  const crownFill =
    wins >= 4
      ? "#FFA300"
      : wins === 3
      ? "#FFA300"
      : wins === 2
      ? "#38BDF8"
      : wins === 1
      ? "#CD7F32"
      : "#94A3B8";

  const crownStroke =
    wins >= 4 ? "#6129E0" : wins === 3 ? "#CC7A00" : "none";

  const gemColor =
    wins >= 4 ? "#6129E0" : wins === 3 ? "#00A1E0" : "#FFFFFF";

  const sizeClass =
    wins >= 4
      ? "h-7 w-7"
      : wins === 3
      ? "h-6 w-6"
      : wins >= 1
      ? "h-5 w-5"
      : "h-4 w-4 opacity-55";

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 transition-all ${
        align === "right" ? "flex-row-reverse" : "flex-row"
      } ${
        isLeading
          ? "bg-amber-100/80 ring-1 ring-[#FFA300]/70 dark:bg-[#FFA300]/15"
          : "bg-slate-100/80 dark:bg-slate-900/70"
      }`}
      title={`${wins} atributo(s) vencido(s)`}
    >
      <span
        className={`font-display text-sm sm:text-base ${
          isLeading
            ? "text-amber-700 dark:text-[#FFA300]"
            : "text-slate-600 dark:text-slate-300"
        }`}
      >
        {wins}
      </span>

      <svg
        viewBox="0 0 36 32"
        className={`${sizeClass} ${
          wins >= 4 ? "drop-shadow-[0_0_6px_rgba(255,163,0,0.7)]" : ""
        }`}
        aria-hidden="true"
      >
        {/* Corpo da Coroa */}
        <path
          d="M4 24 L2 11 L11 17 L18 8 L25 17 L34 11 L32 24 Z"
          fill={crownFill}
          stroke={crownStroke}
          strokeWidth={wins >= 4 ? "2" : "1.2"}
          strokeLinejoin="round"
        />
        {/* Base da Coroa */}
        <rect
          x="5"
          y="25.5"
          width="26"
          height="3.5"
          rx="1.75"
          fill={wins >= 4 ? "#6129E0" : crownFill}
        />

        {/* Jóias no topo evoluindo com o nível de vitória */}
        {wins >= 1 && <circle cx="18" cy="4.5" r="2.4" fill={gemColor} />}
        {wins >= 2 && (
          <>
            <circle cx="3.5" cy="7.5" r="2" fill={gemColor} />
            <circle cx="32.5" cy="7.5" r="2" fill={gemColor} />
          </>
        )}
        {wins >= 3 && (
          <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
        )}
      </svg>
    </div>
  );
}
