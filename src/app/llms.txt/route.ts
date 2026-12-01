import { SITE_CONFIG } from "@/config/site";
import { AI_CONCEPTS } from "@/data/conceptsData";
import { AI_MODELS } from "@/data/modelsData";
import { CURATED_DUELS } from "@/data/seoData";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    "## Páginas Principais",
    `- [Arena Modelos VS (Claude vs. Gemini & Antigravity)](${SITE_CONFIG.url}/)`,
    `- [Arena Conceitos VS (ML, PLN, LLMs, RAG e Agentes)](${SITE_CONFIG.url}/conceitos)`,
    `- [Simulador: Qual Modelo de IA Usar?](${SITE_CONFIG.url}/simulador)`,
    `- [Apoie & Livro Recomendado de Engenharia de IA](${SITE_CONFIG.url}/apoie)`,
    "",
    "## Modelos de IA Cobertos",
    ...AI_MODELS.map(
      (m) =>
        `- **${m.name}** (${m.family}, ${m.environment}, ${m.contextWindowLabel}${
          m.thinkingLevels ? `, Thinking: ${m.thinkingLevels}` : ""
        }): ${m.superpower}. Ideal para: ${m.melhorPara.join("; ")}.`
    ),
    "",
    "## Conceitos de Engenharia de IA",
    ...AI_CONCEPTS.map(
      (c) => `- **${c.name}** (${c.roleLabel}): ${c.oneLiner} Ex.: ${c.miniExample}`
    ),
    "",
    "## Comparativos Diretos (1v1)",
    ...CURATED_DUELS.map(
      (d) => `- [${d.h1}](${SITE_CONFIG.url}/duelo/${d.slug}): ${d.verdictSummary}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
