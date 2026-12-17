import type { Metadata } from "next";
import Link from "next/link";
import { CtaOrcamento } from "@/components/cta-orcamento";
import { ImagemProjeto } from "@/components/imagem-projeto";
import { TituloPagina } from "@/components/titulo-secao";
import { frentes, paginaSobre, site } from "@/content";

export const metadata: Metadata = { title: "Sobre", description: site.descricao };

export default function SobrePage() {
  return (
    <>
      <TituloPagina eyebrow="SOBRE" titulo={paginaSobre.titulo} />

      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <ImagemProjeto imagem={paginaSobre.imagem} proporcao="aspect-[21/9]" tom={1} />
      </div>

      <section className="mx-auto mt-20 grid max-w-[1360px] gap-8 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        <h2 className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">VISÃO GERAL</h2>
        <div className="space-y-5 text-lg md:col-span-6">
          {paginaSobre.historia.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1360px] gap-8 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        <h2 className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">PRINCÍPIOS</h2>
        <ul className="grid gap-10 md:col-span-9 md:grid-cols-3">
          {paginaSobre.principios.map((pr, i) => (
            <li key={pr.titulo}>
              <p className="text-[11px] tracking-[0.3em] text-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-2xl font-light">{pr.titulo}</h3>
              <p className="mt-3 text-muted">{pr.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 grid max-w-[1360px] gap-8 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        <h2 className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">TRÊS FRENTES</h2>
        <ul className="divide-y divide-line border-y border-line md:col-span-9">
          {frentes.map((f, i) => (
            <li key={f.slug}>
              <Link href={`/frentes/${f.slug}`} className="grid gap-2 py-6 transition-colors hover:text-muted md:grid-cols-[4rem_1fr_2fr]">
                <span className="text-[11px] tracking-[0.3em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl font-light">{f.nome}</span>
                <span className="text-muted">{f.resumo}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaOrcamento />
    </>
  );
}
