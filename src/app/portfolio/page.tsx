import type { Metadata } from "next";
import { FiltroFrentes } from "@/components/filtro-frentes";
import { GradeProjetos } from "@/components/grade-projetos";
import { TituloPagina } from "@/components/titulo-secao";
import { getProjetos } from "@/content";

export const metadata: Metadata = { title: "Portfólio", description: "Projetos Fatto3 Home, Studio e Design." };

export default function PortfolioPage() {
  return (
    <>
      <TituloPagina eyebrow="PORTFÓLIO" titulo="Projetos" />
      <FiltroFrentes />
      <GradeProjetos projetos={getProjetos()} />
    </>
  );
}
