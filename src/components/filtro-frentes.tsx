import Link from "next/link";
import { frentes } from "@/content";
import type { FrenteSlug } from "@/content/types";

export function FiltroFrentes({ ativa }: { ativa?: FrenteSlug }) {
  const itens = [{ href: "/portfolio", rotulo: "Todos", ativo: !ativa }, ...frentes.map((f) => ({ href: `/portfolio/${f.slug}`, rotulo: f.nome, ativo: ativa === f.slug }))];
  return (
    <nav aria-label="Filtrar por frente" className="mx-auto flex max-w-[1360px] flex-wrap gap-x-8 gap-y-3 px-6 pb-14 text-[11px] uppercase tracking-[0.25em] md:px-12">
      {itens.map((i) => (
        <Link key={i.href} href={i.href} aria-current={i.ativo ? "page" : undefined} className={i.ativo ? "border-b border-foreground pb-1" : "pb-1 text-muted hover:text-foreground"}>
          {i.rotulo}
        </Link>
      ))}
    </nav>
  );
}
