import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GradeProjetos } from "@/components/grade-projetos";
import { ImagemProjeto } from "@/components/imagem-projeto";
import { frentes, getFrente, getProjetos } from "@/content";

type Props = { params: Promise<{ frente: string }> };

const wrap = "mx-auto max-w-[1360px] px-6 md:px-12";

export function generateStaticParams() {
  return frentes.map((f) => ({ frente: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const frente = getFrente((await params).frente);
  return frente ? { title: frente.nome, description: frente.resumo } : {};
}

export default async function FrentePage({ params }: Props) {
  const frente = getFrente((await params).frente);
  if (!frente) notFound();

  const indice = frentes.findIndex((f) => f.slug === frente.slug);
  const proxima = frentes[(indice + 1) % frentes.length];

  return (
    <>
      <section className={`${wrap} pb-14 pt-20 md:pt-32`}>
        <p className="mb-8 text-[11px] tracking-[0.3em] text-muted">
          {String(indice + 1).padStart(2, "0")} · {frente.nome}
        </p>
        <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.05] md:text-7xl">{frente.resumo}</h1>
      </section>

      <ImagemProjeto imagem={{ alt: `${frente.nome}, aguardando fotografia` }} proporcao="aspect-[4/3] md:aspect-[21/9]" tom={indice} prioridade />

      {/* Texto em duas colunas: rótulo à esquerda, conteúdo à direita */}
      <section className={`${wrap} grid gap-10 pt-24 md:grid-cols-12`}>
        <p className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">SOBRE A FRENTE</p>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-6">
          {frente.descricao.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className={`${wrap} grid gap-10 pt-24 md:grid-cols-12`}>
        <p className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">O QUE FAZEMOS</p>
        <ul className="divide-y divide-line border-y border-line md:col-span-9">
          {frente.servicos.map((s, i) => (
            <li key={s} className="flex items-baseline gap-8 py-6">
              <span className="w-8 text-[11px] tracking-[0.2em] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-2xl font-light md:text-3xl">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-32">
        <div className={`${wrap} mb-12 flex items-baseline justify-between`}>
          <h2 className="font-serif text-4xl font-light">Projetos</h2>
          <Link href={`/portfolio/${frente.slug}`} className="text-[11px] tracking-[0.22em] text-muted hover:text-foreground">
            VER TODOS →
          </Link>
        </div>
        <GradeProjetos projetos={getProjetos(frente.slug)} />
      </section>

      <section className={`${wrap} mt-32 border-t border-line pt-10`}>
        <Link href={`/frentes/${proxima.slug}`} className="group flex items-baseline justify-between gap-6">
          <span className="text-[11px] tracking-[0.3em] text-muted">PRÓXIMA FRENTE</span>
          <span className="font-serif text-3xl font-light group-hover:underline group-hover:underline-offset-4 md:text-5xl">{proxima.nome} →</span>
        </Link>
      </section>
    </>
  );
}
