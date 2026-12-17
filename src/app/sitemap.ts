import type { MetadataRoute } from "next";
import { frentes, legal, navegacao, projetos, site } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixas = ["/", ...navegacao.map((n) => n.href), ...legal.map((n) => n.href), ...frentes.map((f) => `/portfolio/${f.slug}`)];
  const rotas = [...new Set(fixas)];
  return [
    ...rotas.map((r) => ({ url: `${site.url}${r}` })),
    // Projetos em rascunho ficam fora do sitemap.
    ...projetos.filter((p) => !p.rascunho).map((p) => ({ url: `${site.url}/projetos/${p.slug}` })),
  ];
}
