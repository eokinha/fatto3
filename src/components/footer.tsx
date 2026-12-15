import Link from "next/link";
import { legal, navegacao, site } from "@/content";

export function Footer() {
  const { contato, redes } = site;
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-6 py-16 text-sm md:grid-cols-3 md:px-12">
        <div>
          <p className="font-serif text-2xl font-light tracking-[0.4em]">{site.nome}</p>
          <p className="mt-3 max-w-xs text-muted">{site.descricao}</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-3 text-[11px] uppercase tracking-[0.22em]">
          {navegacao.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted hover:text-foreground">
              {item.rotulo}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-muted">
          {contato.email && <a href={`mailto:${contato.email}`}>{contato.email}</a>}
          {contato.telefone && <span>{contato.telefone}</span>}
          {contato.endereco && <span>{contato.endereco}</span>}
          {redes.map((r) => (
            <a key={r.rede} href={r.url} rel="noopener noreferrer" target="_blank">
              {r.rede}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 pb-8 text-[11px] uppercase tracking-[0.2em] text-muted md:px-12">
        <p>© {site.nome}</p>
        <nav aria-label="Legal" className="flex gap-6">
          {legal.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.rotulo}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
