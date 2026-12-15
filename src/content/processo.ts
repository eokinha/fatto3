import { LOREM_CURTO } from "./lorem";
import type { EtapaProcesso } from "./types";

// As 8 etapas e a ordem vêm do briefing.
const titulos = [
  "Briefing",
  "Conceito",
  "Projeto",
  "Especificação",
  "Orçamento",
  "Produção",
  "Montagem",
  "Pós-venda",
];

export const etapas: EtapaProcesso[] = titulos.map((titulo, i) => ({
  ordem: i + 1,
  slug: titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-"),
  titulo,
  descricao: LOREM_CURTO,
}));
