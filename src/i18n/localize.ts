import type { AIModelSpec, ConceptSpec } from "@/types/game";
import {
  ANTIGRAVITY_SPECIAL_INFO,
  type AntigravityThinkingLevelInfo,
} from "@/data/modelsData";
import { ANTIGRAVITY_EN, MODELS_EN } from "@/data/modelsData.en";
import { CONCEPTS_EN } from "@/data/conceptsData.en";
import type { Locale } from "./dictionaries";

export function localizeModel(m: AIModelSpec, locale: Locale): AIModelSpec {
  if (locale !== "en") return m;
  const overlay = MODELS_EN[m.id];
  return overlay ? { ...m, ...overlay } : m;
}

export function localizeConcept(c: ConceptSpec, locale: Locale): ConceptSpec {
  if (locale !== "en") return c;
  const overlay = CONCEPTS_EN[c.id];
  return overlay ? { ...c, ...overlay } : c;
}

export function localizeThinkingInfo(
  info: AntigravityThinkingLevelInfo,
  locale: Locale
): AntigravityThinkingLevelInfo {
  if (locale !== "en") return info;
  return { ...info, usage: ANTIGRAVITY_EN.thinkingLevelUsage[info.level] ?? info.usage };
}

export function localizeNanoBanana(locale: Locale): {
  name: string;
  description: string;
} {
  const base = ANTIGRAVITY_SPECIAL_INFO.nanoBanana;
  if (locale !== "en") return { name: base.name, description: base.description };
  return { name: base.name, description: ANTIGRAVITY_EN.nanoBananaDescription };
}
