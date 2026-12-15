import type { EtapaProcesso } from "./types";

// As 8 etapas e a ordem vêm do briefing. As descrições são TEXTO DE MOCKUP (genéricas).
const etapasBase: { titulo: string; descricao: string }[] = [
  {
    titulo: "Briefing",
    descricao: "[Mockup] Conversa inicial para entender o espaço, a rotina, o orçamento e as expectativas. Texto de exemplo, a ser trocado pelo texto do cliente.",
  },
  {
    titulo: "Conceito",
    descricao: "[Mockup] Primeiras ideias de layout, materiais e atmosfera, apresentadas em referências e esboços. Texto de exemplo.",
  },
  {
    titulo: "Projeto",
    descricao: "[Mockup] Desenvolvimento do desenho com plantas, vistas e perspectivas, revisado junto com o cliente. Texto de exemplo.",
  },
  {
    titulo: "Especificação",
    descricao: "[Mockup] Definição de acabamentos, ferragens e fornecedores, com lista de itens para compra e produção. Texto de exemplo.",
  },
  {
    titulo: "Orçamento",
    descricao: "[Mockup] Valores e prazos organizados por item, para o cliente decidir com clareza. Texto de exemplo.",
  },
  {
    titulo: "Produção",
    descricao: "[Mockup] Fabricação das peças e acompanhamento do cronograma, com avisos de cada avanço. Texto de exemplo.",
  },
  {
    titulo: "Montagem",
    descricao: "[Mockup] Entrega e instalação no local, com conferência de medidas e ajustes finais. Texto de exemplo.",
  },
  {
    titulo: "Pós-venda",
    descricao: "[Mockup] Acompanhamento depois da entrega, com orientações de uso e cuidados. Texto de exemplo.",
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
