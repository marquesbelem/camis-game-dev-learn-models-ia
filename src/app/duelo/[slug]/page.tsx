import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodexView } from "@/components/CodexView";
import {
  FaqAccordionList,
  JsonLdScript,
} from "@/components/SeoAccordionSection";
import { SITE_CONFIG } from "@/config/site";
import { AI_CONCEPTS, getConceptById } from "@/data/conceptsData";
import { AI_MODELS, getModelById } from "@/data/modelsData";
import {
  buildDuelFaq,
  CURATED_DUELS,
  getDuelBySlug,
} from "@/data/seoData";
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

  return {
    title: duel.seoTitle,
    description: duel.metaDescription,
    alternates: {
      canonical: `/duelo/${duel.slug}`,
    },
    openGraph: {
      type: "article",
      title: duel.seoTitle,
      description: duel.metaDescription,
      url: `/duelo/${duel.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: duel.seoTitle,
      description: duel.metaDescription,
    },
  };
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

  const faqItems = buildDuelFaq(duel);
  const parentHref = duel.kind === "models" ? "/" : "/conceitos";
  const parentLabel = duel.kind === "models" ? "Modelos VS" : "Conceitos VS";

  const relatedDuels = CURATED_DUELS.filter(
    (d) => d.kind === duel.kind && d.slug !== duel.slug
  ).slice(0, 6);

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
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  const p1Spec =
    duel.kind === "models"
      ? getModelById(duel.p1) ?? AI_MODELS[0]
      : getConceptById(duel.p1) ?? AI_CONCEPTS[0];
  const p2Spec =
    duel.kind === "models"
      ? getModelById(duel.p2) ?? AI_MODELS[1]
      : getConceptById(duel.p2) ?? AI_CONCEPTS[1];

  const p1Details =
    duel.kind === "models"
      ? getModelById(duel.p1)?.melhorPara ?? []
      : getConceptById(duel.p1)?.useTags ?? [];
  const p2Details =
    duel.kind === "models"
      ? getModelById(duel.p2)?.melhorPara ?? []
      : getConceptById(duel.p2)?.useTags ?? [];

  const p1Example =
    duel.kind === "models"
      ? getModelById(duel.p1)?.exemploRealDev
      : getConceptById(duel.p1)?.miniExample;
  const p2Example =
    duel.kind === "models"
      ? getModelById(duel.p2)?.exemploRealDev
      : getConceptById(duel.p2)?.miniExample;

  return (
    <div className="space-y-5">
      <JsonLdScript data={duelJsonLd} />

      {/* Breadcrumb navegável */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-[#00A1E0]">
          Início
        </Link>
        <span>/</span>
        <Link href={parentHref} className="hover:text-[#00A1E0]">
          {parentLabel}
        </Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">
          {p1Spec.shortName} vs {p2Spec.shortName}
        </span>
      </nav>

      {/* Hero compacto com veredito direto */}
      <header className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-lg text-slate-900 sm:text-2xl dark:text-white">
          {duel.h1}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {duel.verdictSummary}
        </p>
      </header>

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
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-[#00A1E0]/35 bg-white p-5 shadow-sm dark:border-sky-500/30 dark:bg-slate-900">
          <h2 className="font-display text-base text-[#0082B8] dark:text-sky-300">
            🟦 Quando escolher {p1Spec.name}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
            {duel.whenChooseP1}
          </p>
          <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            {p1Details.map((item) => (
              <li key={item}>✅ {item}</li>
            ))}
          </ul>
          {p1Example && (
            <p className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
              💡 Exemplo prático: {p1Example}
            </p>
          )}
        </article>

        <article className="rounded-3xl border border-[#FFA300]/45 bg-white p-5 shadow-sm dark:border-amber-500/30 dark:bg-slate-900">
          <h2 className="font-display text-base text-amber-700 dark:text-amber-300">
            🟧 Quando escolher {p2Spec.name}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
            {duel.whenChooseP2}
          </p>
          <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            {p2Details.map((item) => (
              <li key={item}>✅ {item}</li>
            ))}
          </ul>
          {p2Example && (
            <p className="mt-3 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
              💡 Exemplo prático: {p2Example}
            </p>
          )}
        </article>
      </section>

      {/* FAQ do Duelo */}
      <FaqAccordionList
        title={`❓ Perguntas Frequentes: ${p1Spec.shortName} vs ${p2Spec.shortName}`}
        items={faqItems}
      />

      {/* Outros Duelos Relacionados */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base text-slate-900 sm:text-lg dark:text-white">
          🔗 Outros Duelos Relacionados
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {relatedDuels.map((item) => (
            <Link
              key={item.slug}
              href={`/duelo/${item.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#00A1E0] hover:bg-[#F0FAFE] hover:text-[#0082B8] dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200"
            >
              {item.seoTitle.replace(/ — .+$/, "")}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
