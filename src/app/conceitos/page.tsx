import type { Metadata } from "next";
import { CodexView } from "@/components/CodexView";
import {
  ConceptsSeoCatalog,
  JsonLdScript,
} from "@/components/SeoAccordionSection";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { CONCEPTS_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = {
  title: "Conceitos de IA: ML vs. PLN vs. LLMs vs. RAG vs. Agentes",
  description:
    "Compare na prática Machine Learning, PLN, LLMs (IA Generativa), RAG e Agentes de IA em velocidade, economia, criação, dados privados e autonomia.",
  alternates: {
    canonical: "/conceitos",
  },
  openGraph: {
    title: "Conceitos de IA: ML vs. PLN vs. LLMs vs. RAG vs. Agentes",
    description:
      "Arena 1v1 interativa para entender quando usar ML clássico, PLN, LLMs puros, RAG ou Agentes autônomos.",
    url: "/conceitos",
  },
};

const conceptsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Conceitos essenciais de Engenharia de IA",
      itemListElement: AI_CONCEPTS.map((concept, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: concept.name,
        description: concept.oneLiner,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: CONCEPTS_PAGE_FAQ.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ConceitosPage() {
  return (
    <>
      <JsonLdScript data={conceptsJsonLd} />

      <div className="mb-4 rounded-3xl border border-purple-200/80 bg-white px-4 py-3.5 shadow-sm sm:px-5 dark:border-purple-900/40 dark:bg-slate-900">
        <h1 className="font-display text-base text-slate-900 sm:text-xl dark:text-white">
          Arena de Conceitos de Engenharia de IA: ML, PLN, LLMs, RAG e Agentes
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          Coloque arquiteturas frente a frente para descobrir quando prever com
          ML, consultar documentos com RAG ou agir com Agentes de IA.
        </p>
      </div>

      <CodexView mode="concepts" />
      <ConceptsSeoCatalog />
    </>
  );
}
