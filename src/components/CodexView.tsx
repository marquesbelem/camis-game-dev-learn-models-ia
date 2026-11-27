"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2, Cpu, Layers, Rocket, Sparkles, XCircle } from "lucide-react";
import { AI_MODELS, ANTIGRAVITY_SPECIAL_INFO } from "@/data/modelsData";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { ConceptId, ModelFamily } from "@/types/game";

interface CodexViewProps {
  visitedConcepts: ConceptId[];
  onVisitConcept: (id: ConceptId) => void;
}

function MetricBar({
  label,
  value,
  colorClass,
}: {
  label: string;
  value: number;
  colorClass: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span>{value}/5</span>
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((step) => (
          <div
            key={step}
            className={`h-2 flex-1 rounded-full ${
              step <= value
                ? colorClass
                : "bg-slate-200 dark:bg-slate-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function CodexView({ visitedConcepts, onVisitConcept }: CodexViewProps) {
  const [section, setSection] = useState<"models" | "concepts">("models");
  const [familyFilter, setFamilyFilter] = useState<"all" | "antigravity" | ModelFamily>("all");
  const [selectedConcept, setSelectedConcept] = useState<ConceptId>("machine-learning");

  const filteredModels =
    familyFilter === "all"
      ? AI_MODELS
      : familyFilter === "antigravity"
      ? AI_MODELS.filter((m) => m.environment === "antigravity" || m.environment === "both")
      : AI_MODELS.filter((m) => m.family === familyFilter);

  const activeConcept =
    AI_CONCEPTS.find((c) => c.id === selectedConcept) ?? AI_CONCEPTS[0];

  const handleSelectConcept = (id: ConceptId) => {
    setSelectedConcept(id);
    onVisitConcept(id);
  };

  return (
    <section className="space-y-6">
      {/* Cabeçalho e Seletor Principal */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-lg text-slate-900 sm:text-xl dark:text-slate-50">
            Guia Técnico & Comparativo
          </h1>
          <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            Consulte a qualquer momento para revisar modelos Claude vs. Gemini e conceitos de IA.
          </p>
        </div>

        <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setSection("models")}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold transition-all ${
              section === "models"
                ? "bg-blue-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Claude vs. Gemini
          </button>
          <button
            type="button"
            onClick={() => {
              setSection("concepts");
              onVisitConcept(selectedConcept);
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold transition-all ${
              section === "concepts"
                ? "bg-blue-600 text-white shadow-xs dark:bg-sky-500 dark:text-slate-950"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Conceitos de IA
          </button>
        </div>
      </div>

      {/* SEÇÃO 1: CLAUDE VS GEMINI */}
      {section === "models" ? (
        <div className="space-y-5">
          {/* Resumo Rápido Lado a Lado */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
                Família Claude (Anthropic)
              </span>
              <h2 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
                Haiku → Sonnet → Opus
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                Famosa pela qualidade cirúrgica em escrita de código limpo, seguimento rigoroso de
                instruções e excelência em loops agênticos de engenharia de software.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-200 bg-blue-50/60 p-5 dark:border-sky-900/50 dark:bg-sky-950/20">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-[11px] font-extrabold uppercase text-blue-800 dark:bg-sky-900/60 dark:text-sky-300">
                Família Gemini (API & Google Antigravity)
              </span>
              <h2 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
                Hydrogen → Neon / Carbon / Argon & Flash / Pro
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                No Antigravity, conta com a geração <strong>Gemini 4 (Hydrogen, Neon, Carbon, Argon)</strong>,
                o modo dupla <strong>Orchestrator</strong>, níveis de esforço (Low → Extra) e a série{" "}
                <strong>Gemini 3 (Flash / Pro)</strong> com multimodalidade nativa.
              </p>
            </div>
          </div>

          {/* Filtro por Família e Ambiente */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `Todos os ${AI_MODELS.length} Modelos` },
                { id: "antigravity", label: "🚀 No Antigravity" },
                { id: "gemini", label: "Família Gemini" },
                { id: "claude", label: "Família Claude" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFamilyFilter(f.id)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  familyFilter === f.id
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Card especial do Seletor Antigravity: Thinking Levels + Nano Banana 2 */}
          {(familyFilter === "all" || familyFilter === "antigravity") && (
            <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50/80 via-white to-blue-50/70 p-5 dark:border-sky-900/60 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-extrabold text-white dark:bg-sky-500 dark:text-slate-950">
                  <Rocket className="h-3.5 w-3.5" />
                  Por dentro do Google Antigravity
                </span>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Níveis de Raciocínio (Thinking) & Nano Banana 2
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ANTIGRAVITY_SPECIAL_INFO.thinkingLevels.map((item) => (
                  <div
                    key={item.level}
                    className="rounded-2xl border border-slate-200/80 bg-white/90 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <span className="inline-flex items-center gap-1 font-extrabold text-blue-700 dark:text-sky-300">
                      <Cpu className="h-3.5 w-3.5" />
                      {item.level}
                    </span>
                    <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.usage}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs text-slate-700 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-slate-300">
                <strong className="text-amber-800 dark:text-amber-300">
                  🎨 {ANTIGRAVITY_SPECIAL_INFO.nanoBanana.name}:
                </strong>{" "}
                {ANTIGRAVITY_SPECIAL_INFO.nanoBanana.description}
              </div>
            </div>
          )}

          {/* Cards dos Modelos */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredModels.map((model) => {
              const isClaude = model.family === "claude";
              const barColor = isClaude
                ? "bg-amber-500 dark:bg-amber-400"
                : "bg-blue-600 dark:bg-sky-400";

              return (
                <article
                  key={model.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ${
                            isClaude
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
                              : "bg-blue-100 text-blue-800 dark:bg-sky-900/50 dark:text-sky-300"
                          }`}
                        >
                          {model.family}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-sky-300">
                          {model.environment === "antigravity"
                            ? "Antigravity"
                            : model.environment === "both"
                            ? "API + Antigravity"
                            : "API"}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {model.contextWindowLabel} • {model.costLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-base text-slate-900 dark:text-white">
                        {model.name}
                      </h3>
                      <p className="text-xs font-bold text-blue-600 dark:text-sky-400">
                        {model.tierLabel}
                      </p>
                      {model.thinkingLevels && (
                        <p className="mt-1 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-sky-950/60 dark:text-sky-300">
                          🧠 Esforço: {model.thinkingLevels}
                        </p>
                      )}
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {model.summary}
                      </p>
                    </div>

                    <div className="space-y-2 rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/60">
                      <MetricBar
                        label="Velocidade"
                        value={model.metrics.velocidade}
                        colorClass={barColor}
                      />
                      <MetricBar
                        label="Raciocínio"
                        value={model.metrics.raciocinio}
                        colorClass={barColor}
                      />
                      <MetricBar
                        label="Economia"
                        value={model.metrics.economiaCusto}
                        colorClass={barColor}
                      />
                      <MetricBar
                        label="Multimodalidade"
                        value={model.metrics.multimodalidade}
                        colorClass={barColor}
                      />
                    </div>

                    <div className="space-y-2 text-xs">
                      <p className="font-extrabold text-emerald-700 dark:text-emerald-400">
                        ✅ Melhor para:
                      </p>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                        {model.melhorPara.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="pt-1 font-extrabold text-rose-700 dark:text-rose-400">
                        ⚠️ Evite quando:
                      </p>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                        {model.evitarQuando.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                    <span className="block text-[10px] font-extrabold uppercase text-slate-400">
                      Exemplo real de dev
                    </span>
                    <p className="mt-0.5 font-medium text-slate-700 dark:text-slate-300">
                      {model.exemploRealDev}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* SEÇÃO 2: OS 5 CONCEITOS DE IA */
        <div className="space-y-5">
          {/* Pills dos 5 conceitos */}
          <div className="flex flex-wrap gap-2">
            {AI_CONCEPTS.map((concept) => {
              const isSelected = concept.id === activeConcept.id;
              const visited = visitedConcepts.includes(concept.id);
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => handleSelectConcept(concept.id)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-md dark:bg-sky-500 dark:text-slate-950"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800"
                  }`}
                >
                  <span>{concept.title}</span>
                  {visited && !isSelected && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Card Detalhado do Conceito */}
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase text-blue-700 dark:bg-sky-950/60 dark:text-sky-300">
                  <Sparkles className="h-3 w-3" />
                  {activeConcept.shortTag}
                </span>
                <h2 className="font-display mt-2 text-xl text-slate-900 dark:text-white">
                  {activeConcept.title}
                </h2>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeConcept.resumoSimples}
            </p>

            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 dark:border-sky-900/50 dark:bg-sky-950/30">
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-sky-300">
                💡 Analogia do Mundo Dev
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                {activeConcept.analogiaDev}
              </p>
            </div>

            {/* Fluxo Visual */}
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Como funciona na prática:
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeConcept.fluxoVisual.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <span className="text-2xl">{step.icon}</span>
                    <h3 className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-emerald-50/70 p-4 dark:bg-emerald-950/25">
                <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  🛠️ Exemplo no Software
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeConcept.exemploNoDesenvolvimento}
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50/70 p-4 dark:bg-sky-950/25">
                <p className="text-xs font-extrabold text-blue-800 dark:text-sky-300">
                  🎯 Quando usar
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeConcept.quandoUsar}
                </p>
              </div>
              <div className="rounded-2xl bg-rose-50/70 p-4 dark:bg-rose-950/25">
                <p className="text-xs font-extrabold text-rose-800 dark:text-rose-300">
                  🚫 Erro comum
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeConcept.erroComumDeIniciante}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
