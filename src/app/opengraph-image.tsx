import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "AI Arena VS — Comparador 1v1 de Claude, Gemini, Google Antigravity e Engenharia de IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const bannerBuffer = await readFile(
    path.join(process.cwd(), "public/og-banner.png")
  );

  return new Response(new Uint8Array(bannerBuffer), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
