import type { Metadata } from "next";
import { CommunityView } from "@/components/CommunityView";
import { buildShareMetadata } from "@/config/site";

export const metadata: Metadata = buildShareMetadata({
  title: "Apoie o Projeto & Livro Recomendado de Engenharia de IA",
  description:
    "A AI Arena VS é 100% gratuita para a comunidade dev. Apoie via Pix ou conheça nossa recomendação de livro de Engenharia de IA.",
  path: "/apoie",
});

export default function ApoiePage() {
  return <CommunityView />;
}
