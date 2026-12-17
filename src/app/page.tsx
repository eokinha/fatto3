import Link from "next/link";
import { CtaOrcamento } from "@/components/cta-orcamento";
import { GradeProjetos } from "@/components/grade-projetos";
import { ImagemProjeto } from "@/components/imagem-projeto";
import { frentes, getDestaques, paginaHome } from "@/content";

const wrap = "mx-auto max-w-[1360px] px-6 md:px-12";

export default function Home() {
  return (
    <>
      {/* Abertura: título editorial + foto em largura total (as 4 referências abrem com foto grande) */}
      <section className={`${wrap} pb-14 pt-20 md:pt-32`}>
        <p className="mb-8 text-[11px] tracking-[0.3em] text-muted">{paginaHome.eyebrow}</p>
        <h1 className="max-w-5xl font-serif text-6xl font-light leading-[1.02] md:text-8xl">Fatto3</h1>
        <p className="mt-10 max-w-xl text-lg text-muted">{paginaHome.intro}</p>
      </section>
      <ImagemProjeto imagem={paginaHome.imagem} proporcao="aspect-[4/3] md:aspect-[21/9]" tom={1} prioridade />

      {/* Três frentes: numeradas, sem ícones */}
      <section aria-labelledby="frentes" className={`${wrap} pt-28`}>
        <h2 id="frentes" className="mb-10 text-[11px] tracking-[0.3em] text-muted">
          TRÊS FRENTES
        </h2>
        <ul className="grid gap-x-12 gap-y-16 md:grid-cols-3">
          {frentes.map((f, i) => (
            <li key={f.slug}>
              <Link href={`/frentes/${f.slug}`} className="group block">
                <ImagemProjeto imagem={f.imagem} proporcao="aspect-[4/5]" tom={i} />
                <p className="mt-6 text-[11px] tracking-[0.3em] text-muted">
                  {String(i + 1).padStart(2, "0")} · {f.nome}
                </p>
                <p className="mt-3 font-serif text-2xl font-light group-hover:underline group-hover:underline-offset-4">{f.resumo}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cases" className="pt-32">
        <div className={`${wrap} mb-12 flex items-baseline justify-between`}>
          <h2 id="cases" className="font-serif text-4xl font-light">
            Projetos em destaque
          </h2>
          <Link href="/portfolio" className="text-[11px] tracking-[0.22em] text-muted hover:text-foreground">
            VER PORTFÓLIO →
          </Link>
        </div>
        <GradeProjetos projetos={getDestaques().slice(0, 4)} />
      </section>

      <section className={`${wrap} grid gap-10 pt-32 md:grid-cols-12`}>
        <h2 className="text-[11px] tracking-[0.3em] text-muted md:col-span-3">{paginaHome.manifesto.rotulo}</h2>
        <div className="space-y-6 font-serif text-3xl font-light leading-snug md:col-span-8">
          {paginaHome.manifesto.texto.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
      </section>

      <CtaOrcamento />
    </>
  );
}
