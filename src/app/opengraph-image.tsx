import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "Camis AI Quest — Domine Claude, Gemini, Google Antigravity e Engenharia de IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public/brand/logo-branco-azul.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #0F172A 0%, #053750 55%, #00A1E0 100%)",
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
            style={{ height: 84, width: "auto" }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 9999,
              backgroundColor: "#FFA300",
              color: "#0F172A",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            100% GRATUITO • MOBILE-FIRST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            Camis AI Quest
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#E0F2FE",
              lineHeight: 1.35,
              maxWidth: 980,
            }}
          >
            Aprenda na prática quando usar Claude vs. Gemini (incluindo Google
            Antigravity Gemini 4), RAG, ML, PLN, LLMs e Agentes de IA.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 20,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 9999,
              backgroundColor: "rgba(255,255,255,0.14)",
            }}
          >
            16 Missões Interativas
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 9999,
              backgroundColor: "rgba(255,255,255,0.14)",
            }}
          >
            Simulador Qual Modelo Usar
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 9999,
              backgroundColor: "rgba(255,255,255,0.14)",
            }}
          >
            Revisão Livre Local
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
