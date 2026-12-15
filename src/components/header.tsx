import Link from "next/link";
import { navegacao, site } from "@/content";

const link = "text-[11px] tracking-[0.22em] uppercase text-muted transition-colors hover:text-foreground";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-7 md:px-12">
        <Link href="/" className="font-serif text-2xl font-light tracking-[0.4em]">
          {site.nome}
        </Link>

        {/* Desktop */}
        <nav aria-label="Principal" className="hidden gap-9 md:flex">
          {navegacao.map((item) => (
            <Link key={item.href} href={item.href} className={link}>
              {item.rotulo}
            </Link>
          ))}
        </nav>

        {/* Mobile, sem JavaScript */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none text-[11px] tracking-[0.22em]">MENU</summary>
          <nav aria-label="Principal (mobile)" className="absolute right-0 top-8 z-10 flex w-52 flex-col gap-4 border border-line bg-background p-6">
            {navegacao.map((item) => (
              <Link key={item.href} href={item.href} className={link}>
                {item.rotulo}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
