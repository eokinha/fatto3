import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeloMockup } from "@/components/aviso-mockup";
import { ImagemProjeto } from "@/components/imagem-projeto";
import { TituloPagina } from "@/components/titulo-secao";
import { getFrente, getProjeto, projetos } from "@/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projeto = getProjeto((await params).slug);
  // Projetos de exemplo não devem ser indexados.
  return projeto ? { title: projeto.titulo, description: projeto.resumo, robots: projeto.rascunho ? { index: false } : undefined } : {};
}

export default async function ProjetoPage({ params }: Props) {
  const projeto = getProjeto((await params).slug);
  if (!projeto) notFound();
  const frente = getFrente(projeto.frente);

  return (
    <article>
      <TituloPagina eyebrow={frente?.nome} titulo={projeto.titulo}>
        {projeto.resumo}
      </TituloPagina>

      {projeto.rascunho && (
        <p className="mx-auto mb-8 flex max-w-[1360px] items-center gap-4 px-6 text-sm text-muted md:px-12">
          <SeloMockup /> Projeto de exemplo, fictício. Textos e imagens provisórios.
        </p>
      )}

      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <ImagemProjeto imagem={projeto.imagens[0]} proporcao="aspect-[16/9]" prioridade />
      </div>

      <div className="mx-auto mt-16 grid max-w-[1360px] gap-12 px-6 md:grid-cols-12 md:px-12">
        <div className="space-y-5 md:col-span-7">
          {projeto.descricao.map((p, i) => (
            <p key={i} className="text-lg">{p}</p>
          ))}
        </div>
        <dl className="space-y-4 border-t border-line pt-6 text-sm md:col-span-4 md:col-start-9 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          {projeto.ano && <Ficha rotulo="Ano" valor={String(projeto.ano)} />}
          {projeto.local && <Ficha rotulo="Local" valor={projeto.local} />}
          <Ficha rotulo="Materiais" valor={projeto.materiais.join(", ")} />
          {projeto.ficha.map((f) => (
            <Ficha key={f.rotulo} rotulo={f.rotulo} valor={f.valor} />
          ))}
        </dl>
      </div>

      {projeto.imagens.length > 1 && (
        <div className="mx-auto mt-16 grid max-w-[1360px] gap-12 px-6 sm:grid-cols-2 md:px-12">
          {projeto.imagens.slice(1).map((img, i) => (
            <ImagemProjeto key={i} imagem={img} proporcao="aspect-[4/3]" tom={i + 1} />
          ))}
        </div>
      )}

      <p className="mx-auto mt-16 max-w-[1360px] px-6 md:px-12">
        <Link href={`/portfolio/${projeto.frente}`} className="text-[11px] tracking-[0.25em] text-muted hover:text-foreground">← VOLTAR AO PORTFÓLIO</Link>
      </p>
    </article>
  );
}

function Ficha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div>
      <dt className="text-[11px] tracking-[0.2em] text-muted">{rotulo.toUpperCase()}</dt>
      <dd className="mt-1">{valor}</dd>
    </div>
  );
}
