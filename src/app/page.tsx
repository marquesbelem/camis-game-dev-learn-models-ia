import type { Metadata } from "next";
import { CodexView } from "@/components/CodexView";
import { HomeIntro } from "@/components/HomeIntro";
import {
  JsonLdScript,
  ModelsSeoCatalog,
} from "@/components/SeoAccordionSection";
import { buildShareMetadata, SITE_CONFIG } from "@/config/site";
import { AI_MODELS } from "@/data/modelsData";
import { MODELS_PAGE_FAQ } from "@/data/seoData";

export const metadata: Metadata = buildShareMetadata({
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  path: "/",
  absoluteTitle: true,
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Modelos de IA comparados na AI Arena VS",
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

      <HomeIntro />

      <CodexView mode="models" />
      <ModelsSeoCatalog />
    </>
  );
}
