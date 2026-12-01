import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getConceptById } from "@/data/conceptsData";
import { getModelById } from "@/data/modelsData";
import { CURATED_DUELS, getDuelBySlug } from "@/data/seoData";

export const alt = "Comparativo 1v1 na AI Arena VS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CURATED_DUELS.map((duel) => ({ slug: duel.slug }));
}

async function tryReadFile(relativePath: string): Promise<Buffer | null> {
  try {
    return await readFile(
      path.join(/*turbopackIgnore: true*/ process.cwd(), relativePath)
    );
  } catch {
    return null;
  }
}

export default async function DuelOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);

  const [logoBuffer, bungeeFont, ralewayBold] = await Promise.all([
    tryReadFile("public/brand/logo-amarelo-azul.png"),
    tryReadFile(
      ".agent/skills/cami-brand-identity/assets/FONT/Bungee/Bungee-Regular.ttf"
    ),
    tryReadFile(
      ".agent/skills/cami-brand-identity/assets/FONT/Raleway/static/Raleway-Bold.ttf"
    ),
  ]);

  const logoDataUri = logoBuffer
    ? `data:image/png;base64,${logoBuffer.toString("base64")}`
    : null;

  const fonts: Array<{
    name: string;
    data: Buffer;
    style: "normal";
    weight: 400 | 700;
  }> = [];
  if (bungeeFont) {
    fonts.push({ name: "Bungee", data: bungeeFont, style: "normal", weight: 400 });
  }
  if (ralewayBold) {
    fonts.push({
      name: "Raleway",
      data: ralewayBold,
      style: "normal",
      weight: 700,
    });
  }

  const displayFont = bungeeFont ? "Bungee, sans-serif" : "sans-serif";
  const bodyFont = ralewayBold ? "Raleway, sans-serif" : "sans-serif";

  const p1Name = duel
    ? duel.kind === "models"
      ? getModelById(duel.p1)?.shortName ?? duel.p1
      : getConceptById(duel.p1)?.shortName ?? duel.p1
    : "Modelo A";
  const p2Name = duel
    ? duel.kind === "models"
      ? getModelById(duel.p2)?.shortName ?? duel.p2
      : getConceptById(duel.p2)?.shortName ?? duel.p2
    : "Modelo B";
  const summary =
    duel?.verdictSummary ??
    "Comparativo interativo 1v1 na AI Arena VS.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 56px",
          background:
            "linear-gradient(135deg, #020617 0%, #07263B 55%, #0082B8 100%)",
          color: "#FFFFFF",
          fontFamily: bodyFont,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 20,
              backgroundColor: "#0F172A",
              border: "2px solid rgba(56, 189, 248, 0.35)",
            }}
          >
            {logoDataUri ? (
              <img
                src={logoDataUri}
                alt="Camis GameDev"
                width={154}
                height={50}
                style={{ width: 154, height: 50 }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  fontFamily: displayFont,
                  fontSize: 22,
                  color: "#FFA300",
                }}
              >
                CAMIS GAMEDEV
              </div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 9999,
              backgroundColor: "#FFA300",
              color: "#0F172A",
              fontSize: 19,
              fontWeight: 700,
              fontFamily: displayFont,
            }}
          >
            AI Arena VS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                padding: "14px 28px",
                borderRadius: 24,
                backgroundColor: "rgba(0, 161, 224, 0.25)",
                border: "2px solid #00A1E0",
                fontSize: 40,
                fontFamily: displayFont,
              }}
            >
              {p1Name}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 68,
                height: 68,
                borderRadius: 9999,
                backgroundColor: "#FFA300",
                color: "#0F172A",
                fontSize: 26,
                fontFamily: displayFont,
              }}
            >
              VS
            </div>
            <div
              style={{
                display: "flex",
                padding: "14px 28px",
                borderRadius: 24,
                backgroundColor: "rgba(255, 163, 0, 0.22)",
                border: "2px solid #FFA300",
                fontSize: 40,
                fontFamily: displayFont,
              }}
            >
              {p2Name}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#E0F2FE",
              lineHeight: 1.38,
              maxWidth: 1040,
            }}
          >
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 19,
            fontWeight: 700,
            color: "#CBD5E1",
          }}
        >
          <div style={{ display: "flex" }}>
            Comparativo 1v1 Interativo • 100% Gratuito
          </div>
          <div style={{ display: "flex", color: "#38BDF8" }}>
            ai-arena-vs.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    }
  );
}
