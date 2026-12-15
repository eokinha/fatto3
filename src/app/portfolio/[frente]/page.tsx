import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiltroFrentes } from "@/components/filtro-frentes";
import { GradeProjetos } from "@/components/grade-projetos";
import { TituloPagina } from "@/components/titulo-secao";
import { frentes, getFrente, getProjetos } from "@/content";

type Props = { params: Promise<{ frente: string }> };

export function generateStaticParams() {
  return frentes.map((f) => ({ frente: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const frente = getFrente((await params).frente);
  return frente ? { title: `Portfólio ${frente.nome}`, description: frente.resumo } : {};
}

export default async function PortfolioFrentePage({ params }: Props) {
  const frente = getFrente((await params).frente);
  if (!frente) notFound();

  return (
    <>
      <TituloPagina eyebrow="PORTFÓLIO" titulo={frente.nome} />
      <FiltroFrentes ativa={frente.slug} />
      <GradeProjetos projetos={getProjetos(frente.slug)} />
    </>
  );
}
