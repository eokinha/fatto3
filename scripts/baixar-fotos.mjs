/**
 * Baixa as fotos de exemplo listadas em `fotos-manifesto.mjs` para
 * `public/fotos/` (JPEG, lado maior 1600 px) e gera `public/fotos/CREDITOS.md`.
 *
 * Uso: `node scripts/baixar-fotos.mjs`  (precisa de internet)
 *
 * Licença: Unsplash License (https://unsplash.com/license), uso comercial
 * permitido, sem obrigação de crédito; o crédito é mantido por cortesia e
 * para rastrear a origem de cada imagem.
 */
import { mkdir, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { FOTOS } from "./fotos-manifesto.mjs";

const pasta = join(import.meta.dirname, "..", "public", "fotos");
await mkdir(pasta, { recursive: true });

let baixadas = 0;
for (const f of FOTOS) {
  const destino = join(pasta, f.arquivo);
  const existe = await stat(destino).then((s) => s.size > 10_000).catch(() => false);
  if (existe) continue;
  const url = `https://images.unsplash.com/${f.foto}?w=1600&q=78&fm=jpg&fit=max`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${f.arquivo}: HTTP ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  await writeFile(destino, buf);
  baixadas++;
}

const linhas = FOTOS.map(
  (f) =>
    `| \`${f.arquivo}\` | ${f.tipo} | ${f.autor} (@${f.usuario}) | [página](https://unsplash.com/photos/${f.pagina}) |`,
);
const md = `# Créditos das imagens de exemplo

> **Estas imagens são EXEMPLOS de banco de imagens. Não são projetos, clientes
> nem trabalhos da FATTO.** Servem só para mostrar como o site fica pronto.
> Troque por fotos e renders reais assim que o cliente enviar o material
> (veja o README, passo "Imagens").

- Fonte: [Unsplash](https://unsplash.com)
- Licença: [Unsplash License](https://unsplash.com/license) (uso comercial
  permitido, sem obrigação de crédito, sem revenda das imagens isoladas).
- As fotos do Unsplash+ (pagas) **não** foram usadas.
- Foram só redimensionadas (lado maior 1600 px) e recomprimidas em JPEG.
- Para refazer o download: \`node scripts/baixar-fotos.mjs\`.

| Arquivo | Tipo | Autor | Origem |
| --- | --- | --- | --- |
${linhas.join("\n")}
`;
await writeFile(join(pasta, "CREDITOS.md"), md);
console.log(`Fotos novas baixadas: ${baixadas}. Total no manifesto: ${FOTOS.length}.`);
