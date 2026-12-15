import { frentes } from "./frentes";
import { projetos } from "./projetos";
import { etapas } from "./processo";
import type { Frente, FrenteSlug, Projeto } from "./types";
import { FRENTE_SLUGS } from "./types";

export { site, navegacao, legal } from "./site";
export { frentes, projetos, etapas };
export { paginaHome, paginaSobre, paginaProcesso } from "./paginas";

export function isFrenteSlug(valor: string): valor is FrenteSlug {
  return (FRENTE_SLUGS as readonly string[]).includes(valor);
}

export function getFrente(slug: string): Frente | undefined {
  return frentes.find((f) => f.slug === slug);
}

export function getProjeto(slug: string): Projeto | undefined {
  return projetos.find((p) => p.slug === slug);
}

export function getProjetos(frente?: FrenteSlug): Projeto[] {
  return frente ? projetos.filter((p) => p.frente === frente) : projetos;
}

export function getDestaques(): Projeto[] {
  return projetos.filter((p) => p.destaque);
}
