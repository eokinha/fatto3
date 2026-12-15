import { LOREM } from "./lorem";
import type { Projeto } from "./types";

// Projetos de EXEMPLO para validar layout, filtro e galeria.
// Substituir pelos cases reais (texto e fotos) fornecidos pela equipe.
const base: Pick<Projeto, "materiais" | "ficha" | "tags" | "rascunho"> = {
  materiais: ["A definir"],
  ficha: [{ rotulo: "Status", valor: "Exemplo" }],
  tags: [],
  rascunho: true,
};

export const projetos: Projeto[] = [
  {
    ...base,
    slug: "exemplo-home-01",
    titulo: "Projeto exemplo 01",
    frente: "home",
    ano: 2025,
    resumo: "Exemplo de projeto residencial para validar o layout.",
    descricao: LOREM,
    imagens: [{ alt: "Imagem de exemplo, aguardando fotografia" }],
    destaque: true,
  },
  {
    ...base,
    slug: "exemplo-studio-01",
    titulo: "Projeto exemplo 02",
    frente: "studio",
    ano: 2025,
    resumo: "Exemplo de projeto de arquitetura para validar o layout.",
    descricao: LOREM,
    imagens: [{ alt: "Imagem de exemplo, aguardando fotografia" }],
    destaque: true,
  },
  {
    ...base,
    slug: "exemplo-design-01",
    titulo: "Projeto exemplo 03",
    frente: "design",
    ano: 2025,
    resumo: "Exemplo de mobiliário especial para validar o layout.",
    descricao: LOREM,
    imagens: [{ alt: "Imagem de exemplo, aguardando fotografia" }],
    destaque: true,
  },
];
