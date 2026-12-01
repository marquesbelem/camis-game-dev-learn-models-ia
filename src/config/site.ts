import type { Metadata } from "next";

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ai-arena-vs.vercel.app";

  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  name: "AI Arena VS",
  shortName: "AI Arena VS",
  url: resolveSiteUrl(),
  title: "AI Arena VS — Claude vs. Gemini & Engenharia de IA",
  description:
    "Arena 1v1 interativa e simulador gratuito para escolher na prática entre Claude, Gemini, Google Antigravity (Gemini 4), RAG, ML, PLN e Agentes de IA.",
  locale: "pt_BR",
  ogImage: "/og-banner.png",
  ogImageAlt:
    "AI Arena VS — Comparador 1v1 de Claude, Gemini, Google Antigravity e Engenharia de IA",
  keywords: [
    "Claude vs Gemini",
    "qual modelo de IA usar",
    "Claude Sonnet vs Gemini Flash",
    "Claude Opus vs Sonnet",
    "Google Antigravity",
    "Antigravity Thinking",
    "Gemini 4 Neon",
    "Gemini 4 Carbon",
    "Gemini 4 Hydrogen",
    "Gemini 4 Argon",
    "Claude Sonnet 5.5",
    "Claude Opus 5.5",
    "Claude Haiku",
    "LLMs vs RAG",
    "RAG vs Agentes de IA",
    "Machine Learning vs LLMs",
    "comparativo modelos de IA",
    "Engenharia de IA",
    "jogo educativo programação",
    "gamificação dev",
    "Camis GameDev",
  ],
  author: {
    name: "Camis GameDev",
    url: "http://cmbelem.vercel.app/",
  },
} as const;

export interface ShareMetadataOptions {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  imageUrl?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
}

/**
 * Gera metadados completos de compartilhamento (SEO, Open Graph e Twitter)
 * evitando que o shallow merge do Next.js App Router remova og:image ou twitter:image.
 */
export function buildShareMetadata({
  title,
  description,
  path = "/",
  type = "website",
  imageUrl = SITE_CONFIG.ogImage,
  imageAlt = SITE_CONFIG.ogImageAlt,
  absoluteTitle = false,
}: ShareMetadataOptions): Metadata {
  const socialTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} | ${SITE_CONFIG.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.name,
      url: path,
      title: socialTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}
