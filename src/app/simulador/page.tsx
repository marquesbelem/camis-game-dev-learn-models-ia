import type { Metadata } from "next";
import { SimulatorView } from "@/components/SimulatorView";
import {
  JsonLdScript,
  SimulatorSeoGuide,
} from "@/components/SeoAccordionSection";
import { SIMULATOR_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = {
  title: "Simulador: Qual Modelo de IA Usar no Seu Projeto?",
  description:
    "Ajuste complexidade, tamanho de contexto (até 1M+ tokens), multimodalidade e prioridade de custo para descobrir o modelo ideal entre Claude, Gemini API e Antigravity.",
  alternates: {
    canonical: "/simulador",
  },
  openGraph: {
    title: "Simulador: Qual Modelo de IA Usar no Seu Projeto?",
    description:
      "Recomendação prática e gratuita entre Claude (Haiku, Sonnet, Opus) e Gemini (Flash-Lite, Flash, Pro, Antigravity Gemini 4).",
    url: "/simulador",
  },
};

const simulatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SIMULATOR_PAGE_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function SimuladorPage() {
  return (
    <>
      <JsonLdScript data={simulatorJsonLd} />
      <SimulatorView />
      <SimulatorSeoGuide />
    </>
  );
}
