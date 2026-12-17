import { site } from "@/content";

/** Faixa fixa no topo enquanto o site tiver conteúdo de mockup (`site.mockup`). */
export function AvisoMockup() {
  if (!site.mockup) return null;
  return (
    <div role="note" className="sticky top-0 z-30 bg-foreground px-6 py-2 text-center text-[11px] tracking-[0.2em] text-background">
      MOCKUP · TEXTOS E FOTOS DE EXEMPLO (BANCO DE IMAGENS), NÃO SÃO CONTEÚDO DO CLIENTE
    </div>
  );
}

/** Selo pequeno para cards e blocos de conteúdo provisório. */
export function SeloMockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block border border-current px-2 py-0.5 text-[10px] tracking-[0.2em] ${className}`}>MOCKUP</span>
  );
}
