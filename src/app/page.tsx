import type { Metadata } from "next";
import { CodexView } from "@/components/CodexView";
import {
  JsonLdScript,
  ModelsSeoCatalog,
} from "@/components/SeoAccordionSection";
import { SITE_CONFIG } from "@/config/site";
import { AI_MODELS } from "@/data/modelsData";
import { MODELS_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: "/",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Modelos de IA comparados na Camis AI Arena VS",
      itemListElement: AI_MODELS.map((model, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: model.name,
        description: model.summary,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: MODELS_PAGE_FAQ.map((faq) => ({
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

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={homeJsonLd} />

      <div className="mb-4 rounded-3xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm sm:px-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-base text-slate-900 sm:text-xl dark:text-white">
          Comparador de Modelos de IA: Claude vs. Gemini & Antigravity
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          Compare velocidade, raciocínio, economia, multimodalidade e níveis de
          esforço (Low a Extra) para escolher o modelo ideal em segundos.
        </p>
      </div>

      <CodexView mode="models" />
      <ModelsSeoCatalog />
    </>
  );
}
