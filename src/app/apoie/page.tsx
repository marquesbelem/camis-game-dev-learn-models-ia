import type { Metadata } from "next";
import { CommunityView } from "@/components/CommunityView";

export const metadata: Metadata = {
  title: "Apoie o Projeto & Livro Recomendado de Engenharia de IA",
  description:
    "A Camis AI Arena VS é 100% gratuita para a comunidade dev. Apoie via Pix ou conheça nossa recomendação de livro para Engenharia de IA em produção.",
  alternates: {
    canonical: "/apoie",
  },
  openGraph: {
    title: "Apoie o Projeto & Livro Recomendado de Engenharia de IA",
    description:
      "Plataforma educacional gratuita para aprender modelos Claude, Gemini e Engenharia de IA na prática.",
    url: "/apoie",
  },
};

export default function ApoiePage() {
  return <CommunityView />;
}
