export function TituloPagina({ eyebrow, titulo, children }: { eyebrow?: string; titulo: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1360px] px-6 pb-14 pt-20 md:px-12 md:pt-28">
      {eyebrow && <p className="mb-6 text-[11px] tracking-[0.3em] text-muted">{eyebrow}</p>}
      <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.05] md:text-7xl">{titulo}</h1>
      {children && <div className="mt-8 max-w-2xl text-lg text-muted">{children}</div>}
    </div>
  );
}
