import type { Metadata } from "next";
import { CodexView } from "@/components/CodexView";
import {
  ConceptsSeoCatalog,
  JsonLdScript,
} from "@/components/SeoAccordionSection";
import { ConceptsHero } from "@/components/SeoPageParts";
import { buildShareMetadata } from "@/config/site";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { CONCEPTS_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = buildShareMetadata({
  title: "Conceitos de IA: ML vs. PLN vs. LLMs vs. RAG vs. Agentes",
  description:
    "Compare na prática Machine Learning, PLN, LLMs, RAG e Agentes de IA em velocidade, economia, criação, dados privados e autonomia.",
  path: "/conceitos",
});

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

      <ConceptsHero />

      <CodexView mode="concepts" />
      <ConceptsSeoCatalog />
    </>
  );
}
