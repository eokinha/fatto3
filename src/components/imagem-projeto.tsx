import Image from "next/image";
import type { Imagem } from "@/content/types";

/** Tons dos blocos neutros (substituem as fotos até o cliente enviar). */
const TONS = ["bg-surface", "bg-stone", "bg-clay"] as const;

/** Mostra a foto; sem `src`, mostra um bloco neutro (placeholder) no mesmo formato. */
export function ImagemProjeto({
  imagem,
  proporcao = "aspect-[3/2]",
  prioridade = false,
  tom = 0,
}: {
  imagem: Imagem;
  proporcao?: string;
  prioridade?: boolean;
  /** Variação de tom do placeholder (0 a 2), só para dar ritmo à grade. */
  tom?: number;
}) {
  const fundo = TONS[tom % TONS.length];
  const selo = imagem.mockup ? (
    <span className="pointer-events-none absolute left-3 top-3 bg-background/90 px-2 py-1 text-[10px] tracking-[0.2em] text-foreground">MOCKUP</span>
  ) : null;

  if (!imagem.src) {
    return (
      <div role="img" aria-label={imagem.alt} className={`relative ${proporcao} w-full ${fundo}`}>
        {selo}
      </div>
    );
  }
  return (
    <div className={`relative ${proporcao} w-full overflow-hidden ${fundo}`}>
      <Image
        src={imagem.src}
        alt={imagem.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        priority={prioridade}
        // Os mockups são SVG (já leves); o otimizador do Next não processa SVG.
        unoptimized={imagem.src.endsWith(".svg")}
      />
      {selo}
    </div>
  );
}
