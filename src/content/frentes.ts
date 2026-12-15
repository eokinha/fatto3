import { LOREM } from "./lorem";
import type { Frente } from "./types";

// Textos provisórios (lorem ipsum). O cliente fornece o conteúdo final.

export const frentes: Frente[] = [
  {
    slug: "home",
    nome: "FATTO HOME",
    resumo: "Móveis planejados e soluções residenciais.",
    descricao: LOREM,
    servicos: ["Móveis planejados", "Soluções residenciais"],
  },
  {
    slug: "studio",
    nome: "FATTO STUDIO",
    resumo: "Arquitetura, interiores, consultoria e projetos.",
    descricao: LOREM,
    servicos: ["Arquitetura", "Interiores", "Consultoria", "Projetos"],
  },
  {
    slug: "design",
    nome: "FATTO DESIGN",
    resumo: "Mobiliário e soluções especiais.",
    descricao: LOREM,
    servicos: ["Mobiliário especial", "Soluções sob medida"],
  },
];
