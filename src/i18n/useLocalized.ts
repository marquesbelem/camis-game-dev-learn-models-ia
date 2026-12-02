"use client";

import { useMemo } from "react";
import { AI_MODELS } from "@/data/modelsData";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { useI18n } from "./I18nProvider";
import { localizeConcept, localizeModel } from "./localize";

export function useLocalizedModels() {
  const { locale } = useI18n();
  return useMemo(() => AI_MODELS.map((m) => localizeModel(m, locale)), [locale]);
}

export function useLocalizedConcepts() {
  const { locale } = useI18n();
  return useMemo(
    () => AI_CONCEPTS.map((c) => localizeConcept(c, locale)),
    [locale]
  );
}
