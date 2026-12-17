import type { EtapaProcesso } from "./types";

// As 8 etapas e a ordem vêm do briefing. As descrições são genéricas, sem dados reais da empresa.
const etapasBase: { titulo: string; descricao: string }[] = [
  {
    titulo: "Briefing",
    descricao: "Conversa inicial para entender o espaço, a rotina, o orçamento e as expectativas.",
  },
  {
    titulo: "Conceito",
    descricao: "Primeiras ideias de layout, materiais e atmosfera, apresentadas em referências e esboços.",
  },
  {
    titulo: "Projeto",
    descricao: "Desenvolvimento do desenho com plantas, vistas e perspectivas, revisado junto com o cliente.",
  },
  {
    titulo: "Especificação",
    descricao: "Definição de acabamentos, ferragens e fornecedores, com lista de itens para compra e produção.",
  },
  {
    titulo: "Orçamento",
    descricao: "Valores e prazos organizados por item, para o cliente decidir com clareza.",
  },
  {
    titulo: "Produção",
    descricao: "Fabricação das peças e acompanhamento do cronograma, com avisos de cada avanço.",
  },
  {
    titulo: "Montagem",
    descricao: "Entrega e instalação no local, com conferência de medidas e ajustes finais.",
  },
  {
    titulo: "Pós-venda",
    descricao: "Acompanhamento depois da entrega, com orientações de uso e cuidados.",
  },
];

export const etapas: EtapaProcesso[] = etapasBase.map(({ titulo, descricao }, i) => ({
  ordem: i + 1,
  slug: titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-"),
  titulo,
  descricao,
}));
