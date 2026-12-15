import Link from "next/link";
import { getFrente } from "@/content";
import type { Projeto } from "@/content/types";
import { SeloMockup } from "./aviso-mockup";
import { ImagemProjeto } from "./imagem-projeto";

export function ProjetoCard({ projeto, indice = 0 }: { projeto: Projeto; indice?: number }) {
  const frente = getFrente(projeto.frente);
  return (
    <Link href={`/projetos/${projeto.slug}`} className="group block">
      <ImagemProjeto imagem={projeto.imagens[0]} tom={indice} />
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-2xl font-light group-hover:underline group-hover:underline-offset-4">{projeto.titulo}</h3>
        <span className="flex items-center gap-3 text-[11px] tracking-[0.2em] text-muted">
          {projeto.rascunho && <SeloMockup />}
          {frente?.nome}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">{projeto.resumo}</p>
    </Link>
  );
}
