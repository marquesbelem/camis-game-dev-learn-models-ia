import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getConceptById } from "@/data/conceptsData";
import { getModelById } from "@/data/modelsData";
import { CURATED_DUELS, getDuelBySlug } from "@/data/seoData";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CURATED_DUELS.map((duel) => ({ slug: duel.slug }));
}

export default async function DuelOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const duel = getDuelBySlug(slug);

  const logoBuffer = await readFile(
    path.join(process.cwd(), "public/brand/logo-branco-azul.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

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
    "Comparativo interativo 1v1 na Camis AI Arena VS.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px",
          background:
            "linear-gradient(135deg, #0F172A 0%, #07263B 55%, #0082B8 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <img
            src={logoDataUri}
            alt="Camis GameDev"
            style={{ height: 76, width: "auto" }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 9999,
              backgroundColor: "#FFA300",
              color: "#0F172A",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            CAMIS AI ARENA VS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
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
                fontSize: 44,
                fontWeight: 900,
              }}
            >
              {p1Name}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 72,
                height: 72,
                borderRadius: 9999,
                backgroundColor: "#FFA300",
                color: "#0F172A",
                fontSize: 30,
                fontWeight: 900,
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
                fontSize: 44,
                fontWeight: 900,
              }}
            >
              {p2Name}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#E0F2FE",
              lineHeight: 1.35,
              maxWidth: 1020,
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
            fontSize: 20,
            fontWeight: 700,
            color: "#CBD5E1",
          }}
        >
          <div style={{ display: "flex" }}>
            Comparativo 1v1 Interativo • 100% Gratuito
          </div>
          <div style={{ display: "flex", color: "#38BDF8" }}>
            Por Camis GameDev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
