import type { Metadata } from "next";
import { CtaOrcamento } from "@/components/cta-orcamento";
import { TituloPagina } from "@/components/titulo-secao";
import { ImagemProjeto } from "@/components/imagem-projeto";
import { etapas, paginaProcesso } from "@/content";

export const metadata: Metadata = { title: "Processo", description: "As oito etapas do processo Fatto3, do briefing ao pós-venda." };

export default function ProcessoPage() {
  return (
    <>
      <TituloPagina eyebrow="PROCESSO" titulo={paginaProcesso.titulo}>
        {paginaProcesso.intro}
      </TituloPagina>
      <div className="mx-auto mb-20 max-w-[1360px] px-6 md:px-12">
        <ImagemProjeto imagem={paginaProcesso.imagem} proporcao="aspect-[21/9]" tom={2} />
      </div>
      <ol className="mx-auto max-w-[1360px] divide-y divide-line border-y border-line px-6 md:px-12">
        {etapas.map((e) => (
          <li key={e.slug} id={e.slug} className="grid gap-4 py-10 md:grid-cols-12 md:gap-12">
            <span className="text-[11px] tracking-[0.3em] text-muted md:col-span-2">{String(e.ordem).padStart(2, "0")}</span>
            <h2 className="font-serif text-3xl font-light md:col-span-4">{e.titulo}</h2>
            <p className="text-muted md:col-span-6">{e.descricao}</p>
          </li>
        ))}
      </ol>
      <CtaOrcamento />
    </>
  );
}
