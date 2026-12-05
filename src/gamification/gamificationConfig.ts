export type TierId =
  | "bronze"
  | "silver"
  | "gold"
  | "platinum"
  | "diamond"
  | "legend";

export interface TierDefinition {
  index: number;
  id: TierId;
  xp: number;
  colors: [string, string, string];
  spark: string;
  glow: string;
  glowStrong: string;
  symbol: string;
  symbolDark: string;
  emblemGlyph: string;
}

export const PRESTIGE_STEP = 250;
export const SUBLEVELS_PER_TIER = 4;
export const DAILY_XP_GOAL = 100;

/**
 * Curva Rápida (50% dos limiares padrão) em 6 Tiers + Prestígio Infinito
 */
export const TIERS: TierDefinition[] = [
  {
    index: 0,
    id: "bronze",
    xp: 0,
    colors: ["#C2410C", "#F59E0B", "#FDBA74"],
    spark: "#FDE047",
    glow: "rgba(245, 158, 11, 0.28)",
    glowStrong: "rgba(245, 158, 11, 0.52)",
    symbol: "/brand/symbols/plus-amarelo.png",
    symbolDark: "/brand/symbols/plus-branco.png",
    emblemGlyph: "+",
  },
  {
    index: 1,
    id: "silver",
    xp: 150,
    colors: ["#3B82F6", "#38BDF8", "#C4B5FD"],
    spark: "#E0F2FE",
    glow: "rgba(56, 189, 248, 0.34)",
    glowStrong: "rgba(56, 189, 248, 0.58)",
    symbol: "/brand/symbols/colchete-azul.png",
    symbolDark: "/brand/symbols/colchete-branco.png",
    emblemGlyph: "[ ]",
  },
  {
    index: 2,
    id: "gold",
    xp: 350,
    colors: ["#D97706", "#FACC15", "#FB7185"],
    spark: "#FEF08A",
    glow: "rgba(250, 204, 21, 0.38)",
    glowStrong: "rgba(250, 204, 21, 0.64)",
    symbol: "/brand/symbols/estrela-amarela.png",
    symbolDark: "/brand/symbols/estrela-amarela.png",
    emblemGlyph: "★",
  },
  {
    index: 3,
    id: "platinum",
    xp: 750,
    colors: ["#06B6D4", "#38BDF8", "#A855F7"],
    spark: "#A5F3FC",
    glow: "rgba(6, 182, 212, 0.4)",
    glowStrong: "rgba(168, 85, 247, 0.62)",
    symbol: "/brand/symbols/x-azul.png",
    symbolDark: "/brand/symbols/x-branco.png",
    emblemGlyph: "X",
  },
  {
    index: 4,
    id: "diamond",
    xp: 1500,
    colors: ["#06B6D4", "#6366F1", "#EC4899"],
    spark: "#F5D0FE",
    glow: "rgba(99, 102, 241, 0.44)",
    glowStrong: "rgba(236, 72, 153, 0.66)",
    symbol: "/brand/symbols/estrela-azul.png",
    symbolDark: "/brand/symbols/estrela-azul.png",
    emblemGlyph: "◆",
  },
  {
    index: 5,
    id: "legend",
    xp: 3500,
    colors: ["#F59E0B", "#22D3EE", "#EC4899"],
    spark: "#FDE047",
    glow: "rgba(168, 85, 247, 0.48)",
    glowStrong: "rgba(34, 211, 238, 0.72)",
    symbol: "/brand/symbols/estrela-roxa.png",
    symbolDark: "/brand/symbols/estrela-amarela.png",
    emblemGlyph: "♛",
  },
];

export type CosmeticSlot = "title" | "aura" | "crest" | "celebration";
export type AchievementMetric = "xp" | "streak" | "actions" | "duels";

export interface AchievementDefinition {
  id: string;
  slot: CosmeticSlot;
  metric: AchievementMetric;
  goal: number;
  rank: 1 | 2;
  icon: string;
  crest: string;
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: "firstStep",
    slot: "title",
    metric: "xp",
    goal: 15,
    rank: 1,
    icon: "/brand/symbols/plus-azul.png",
    crest: "/brand/symbols/plus-azul.png",
  },
  {
    id: "missionHunter",
    slot: "title",
    metric: "xp",
    goal: 150,
    rank: 2,
    icon: "/brand/symbols/colchete-roxo.png",
    crest: "/brand/symbols/colchete-roxo.png",
  },
  {
    id: "streak3",
    slot: "aura",
    metric: "streak",
    goal: 20,
    rank: 1,
    icon: "/brand/symbols/estrela-amarela.png",
    crest: "/brand/symbols/estrela-amarela.png",
  },
  {
    id: "streak7",
    slot: "aura",
    metric: "streak",
    goal: 50,
    rank: 2,
    icon: "/brand/symbols/estrela-roxa.png",
    crest: "/brand/symbols/estrela-roxa.png",
  },
  {
    id: "deepFocus",
    slot: "crest",
    metric: "actions",
    goal: 40,
    rank: 1,
    icon: "/brand/symbols/colchete-azul.png",
    crest: "/brand/symbols/colchete-azul.png",
  },
  {
    id: "duelMaster",
    slot: "crest",
    metric: "duels",
    goal: 80,
    rank: 2,
    icon: "/brand/symbols/x-roxo.png",
    crest: "/brand/symbols/x-roxo.png",
  },
  {
    id: "goldenAscent",
    slot: "celebration",
    metric: "xp",
    goal: 350,
    rank: 1,
    icon: "/brand/symbols/estrela-amarela.png",
    crest: "/brand/symbols/estrela-amarela.png",
  },
  {
    id: "legendSovereign",
    slot: "celebration",
    metric: "xp",
    goal: 3500,
    rank: 2,
    icon: "/brand/symbols/x-amarelo.png",
    crest: "/brand/symbols/x-amarelo.png",
  },
];

export type QuestTrack =
  | "duels"
  | "concepts"
  | "simulator"
  | "maxCombo"
  | "crits";

export interface QuestDefinition {
  id: string;
  track: QuestTrack;
  goal: number;
  xp: number;
}

export const QUEST_POOL: QuestDefinition[] = [
  { id: "q_duels2", track: "duels", goal: 2, xp: 35 },
  { id: "q_concepts1", track: "concepts", goal: 1, xp: 30 },
  { id: "q_sim1", track: "simulator", goal: 1, xp: 30 },
  { id: "q_duels4", track: "duels", goal: 4, xp: 45 },
  { id: "q_combo3", track: "maxCombo", goal: 3, xp: 40 },
  { id: "q_crit1", track: "crits", goal: 1, xp: 45 },
];

export type CardRewardId = "overdrive" | "comboSurge" | "supplies" | "jackpot";

export const CARD_REWARDS: Array<{ id: CardRewardId; icon: string }> = [
  { id: "overdrive", icon: "⚡" },
  { id: "comboSurge", icon: "💥" },
  { id: "supplies", icon: "🔥" },
  { id: "jackpot", icon: "💎" },
];

export function getTierIndex(xp: number): number {
  return TIERS.reduce((acc, tier, idx) => (xp >= tier.xp ? idx : acc), 0);
}

export function getPrestigeStars(xp: number): number {
  const topXp = TIERS[TIERS.length - 1].xp;
  return xp >= topXp ? Math.floor((xp - topXp) / PRESTIGE_STEP) : 0;
}

export function getGlobalLevel(xp: number): number {
  return 1 + Math.floor(xp / 45);
}

export function getComboMult(count: number): number {
  if (count >= 4) return 1.5;
  if (count === 3) return 1.3;
  if (count === 2) return 1.15;
  return 1;
}
