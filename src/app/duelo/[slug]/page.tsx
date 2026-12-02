import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CodexView } from "@/components/CodexView";
import { JsonLdScript } from "@/components/SeoAccordionSection";
import {
  DuelAnalysis,
  DuelHeader,
  DuelRelated,
} from "@/components/SeoPageParts";
import { buildShareMetadata, SITE_CONFIG } from "@/config/site";
import { CURATED_DUELS, getDuelBySlug } from "@/data/seoData";
import { ConceptId, ModelId } from "@/types/game";

export const dynamicParams = false;

export function generateStaticParams() {
  return CURATED_DUELS.map((duel) => ({ slug: duel.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);
  if (!duel) return {};

  return buildShareMetadata({
    title: duel.seoTitle,
    description: duel.metaDescription,
    path: `/duelo/${duel.slug}`,
    type: "article",
    imageUrl: `/duelo/${duel.slug}/opengraph-image`,
    imageAlt: `${duel.seoTitle} — ${SITE_CONFIG.name}`,
  });
}

export default async function DuelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);
  if (!duel) {
    notFound();
  }
  const parentHref = duel.kind === "models" ? "/" : "/conceitos";
  const parentLabel = duel.kind === "models" ? "Modelos VS" : "Conceitos VS";

  const duelJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: parentLabel,
            item: `${SITE_CONFIG.url}${parentHref === "/" ? "" : parentHref}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: duel.h1,
            item: `${SITE_CONFIG.url}/duelo/${duel.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="space-y-5">
      <JsonLdScript data={duelJsonLd} />

      {/* Breadcrumb + hero com veredito (client, bilíngue) */}
      <DuelHeader slug={duel.slug} />

      {/* Arena interativa pré-carregada com os lutadores do duelo */}
      <CodexView
        mode={duel.kind}
        initialModelPair={
          duel.kind === "models"
            ? { p1: duel.p1 as ModelId, p2: duel.p2 as ModelId }
            : undefined
        }
        initialConceptPair={
          duel.kind === "concepts"
            ? { p1: duel.p1 as ConceptId, p2: duel.p2 as ConceptId }
            : undefined
        }
      />

      {/* Análise Editorial Frente a Frente */}
      <DuelAnalysis slug={duel.slug} />

      {/* Outros Duelos Relacionados */}
      <DuelRelated slug={duel.slug} />
    </div>
  );
}
