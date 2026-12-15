import type { Projeto } from "@/content/types";
import { ProjetoCard } from "./projeto-card";

/** Duas colunas em telas largas: fotos grandes, muito respiro entre os projetos. */
export function GradeProjetos({ projetos }: { projetos: Projeto[] }) {
  if (projetos.length === 0) {
    return <p className="mx-auto max-w-[1360px] px-6 text-muted md:px-12">Nenhum projeto publicado nesta frente ainda.</p>;
  }
  return (
    <ul className="mx-auto grid max-w-[1360px] gap-x-12 gap-y-20 px-6 md:grid-cols-2 md:px-12">
      {projetos.map((p, i) => (
        <li key={p.slug}>
          <ProjetoCard projeto={p} indice={i} />
        </li>
      ))}
    </ul>
  );
}
