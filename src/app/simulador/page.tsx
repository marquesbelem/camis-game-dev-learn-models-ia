import type { Metadata } from "next";
import { SimulatorView } from "@/components/SimulatorView";
import {
  JsonLdScript,
  SimulatorSeoGuide,
} from "@/components/SeoAccordionSection";
import { buildShareMetadata } from "@/config/site";
import { SIMULATOR_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = buildShareMetadata({
  title: "Simulador: Qual Modelo de IA Usar no Seu Projeto?",
  description:
    "Ajuste complexidade, contexto (até 1M+ tokens), multimodalidade e custo para descobrir o modelo ideal entre Claude, Gemini e Antigravity.",
  path: "/simulador",
});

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
