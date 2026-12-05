import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HeaderHUD } from "@/components/HeaderHUD";
import { BottomNav } from "@/components/BottomNav";
import { FooterSignature } from "@/components/FooterSignature";
import { GameStageBackground } from "@/components/GameStageBackground";
import { GamificationDeck } from "@/components/GamificationDeck";
import { GamificationOverlays } from "@/components/GamificationOverlays";
import { I18nProvider } from "@/i18n/I18nProvider";
import { ProgressProvider } from "@/gamification/ProgressProvider";
import { SITE_CONFIG } from "@/config/site";
import { Analytics } from "@vercel/analytics/next"

const bungee = localFont({
  src: "./fonts/Bungee-Regular.ttf",
  weight: "400",
  variable: "--font-bungee",
  display: "swap",
});

const raleway = localFont({
  src: "./fonts/Raleway-VariableFont_wght.ttf",
  weight: "100 900",
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  applicationName: SITE_CONFIG.name,
  category: "education",
  authors: [{ name: SITE_CONFIG.author.name, url: SITE_CONFIG.author.url }],
  creator: SITE_CONFIG.author.name,
  publisher: SITE_CONFIG.author.name,
  alternates: {
    canonical: "/",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.ogImageAlt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: SITE_CONFIG.ogImageAlt,
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E11D48" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.author.name,
      url: SITE_CONFIG.author.url,
      logo: `${SITE_CONFIG.url}/brand/logo-preto.png`,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_CONFIG.url}/#webapp`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      description: SITE_CONFIG.description,
      image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BRL",
      },
      author: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
      publisher: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
      teaches: [
        "Claude Haiku, Sonnet 5.5 e Opus 5.5",
        "Gemini Flash-Lite, 3.8 Flash e 3.1 Pro",
        "Google Antigravity Gemini 4 (Hydrogen, Neon, Carbon, Argon) e Orchestrator",
        "Machine Learning (ML)",
        "Processamento de Linguagem Natural (PLN)",
        "IA Generativa e LLMs",
        "RAG (Retrieval-Augmented Generation)",
        "Agentes de IA",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bungee.variable} ${raleway.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-rose-500/20 selection:text-[#BE123C] dark:selection:text-rose-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <I18nProvider>
            <ProgressProvider>
              <GameStageBackground />
              <div className="relative z-10 flex min-h-screen flex-col">
                <HeaderHUD />
                <GamificationDeck />
                <BottomNav />
                <main className="mx-auto w-full max-w-5xl flex-1 px-3 pt-3 sm:px-6 sm:pt-4">
                  {children}
                </main>
                <FooterSignature />
              </div>
              <GamificationOverlays />
            </ProgressProvider>
          </I18nProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
