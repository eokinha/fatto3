import { TituloPagina } from "./titulo-secao";

/** Versão do rascunho jurídico. Atualizar a data a cada alteração do texto. */
export const VERSAO_RASCUNHO = "15/12/2026";

/** Valores que o time ainda precisa informar. Mostrados entre colchetes, nunca inventados. */
export const DADOS_PENDENTES = {
  controlador: "[RAZÃO SOCIAL DA FATTO]",
  cnpj: "[CNPJ]",
  contatoPrivacidade: "[E-MAIL PARA ASSUNTOS DE PRIVACIDADE]",
} as const;

export function PaginaLegal({ eyebrow, titulo, children }: { eyebrow: string; titulo: string; children: React.ReactNode }) {
  return (
    <>
      <TituloPagina eyebrow={eyebrow} titulo={titulo} />
      <div className="mx-auto max-w-[1360px] px-6 md:px-12"><div className="max-w-3xl">
        <aside role="note" className="mb-12 border border-foreground p-5 text-sm">
          <p className="font-medium tracking-widest">RASCUNHO PARA REVISÃO JURÍDICA</p>
          <p className="mt-2 text-muted">
            Versão de {VERSAO_RASCUNHO}. Este texto não foi revisado por advogado, não é parecer jurídico e não garante conformidade com a LGPD ou
            com qualquer outra lei. Os trechos entre colchetes precisam ser preenchidos pela Fatto3 antes da publicação.
          </p>
        </aside>
        <div className="space-y-5 text-base leading-relaxed [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </div></div>
    </>
  );
}
