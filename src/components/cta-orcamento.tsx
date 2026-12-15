import Link from "next/link";

/** Convite final das páginas: leva ao formulário de orçamento (WhatsApp). */
export function CtaOrcamento({ titulo = "Vamos conversar sobre o seu projeto?" }: { titulo?: string }) {
  return (
    <section className="mx-auto mt-32 max-w-[1360px] border-t border-line px-6 pt-20 md:px-12">
      <h2 className="max-w-3xl font-serif text-4xl font-light leading-tight md:text-6xl">{titulo}</h2>
      <Link
        href="/contato"
        className="mt-10 inline-block border border-foreground px-8 py-4 text-[11px] tracking-[0.3em] transition-colors hover:bg-foreground hover:text-background"
      >
        PEDIR ORÇAMENTO
      </Link>
    </section>
  );
}
