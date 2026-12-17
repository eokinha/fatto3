import type { Frente } from "./types";

// Textos das frentes: descrições genéricas, sem dados reais da empresa (sem sócios, clientes ou números).
// O cliente pode refinar a redação. As imagens são fotos de banco de imagens (public/fotos/, créditos em CREDITOS.md)
// até o cliente enviar as dele.

export const frentes: Frente[] = [
  {
    slug: "home",
    nome: "Fatto3 Home",
    resumo: "Móveis planejados e soluções residenciais.",
    descricao: [
      "A frente Home cuida do interior da casa: cozinhas, closets, home offices e áreas de estar pensados para a rotina de quem vive nelas.",
      "Cada peça é desenhada sob medida, com atenção a proporções, encaixes e acabamentos.",
    ],
    servicos: ["Móveis planejados", "Soluções residenciais"],
    imagem: { src: "/fotos/frente-home.jpg", alt: "Ambiente residencial com móveis planejados", mockup: true },
  },
  {
    slug: "studio",
    nome: "Fatto3 Studio",
    resumo: "Arquitetura, interiores, consultoria e projetos.",
    descricao: [
      "A frente Studio reúne arquitetura e interiores: do primeiro estudo de ocupação do espaço ao projeto executivo.",
      "A consultoria atende quem já tem um projeto em andamento e precisa de uma segunda opinião técnica.",
    ],
    servicos: ["Arquitetura", "Interiores", "Consultoria", "Projetos"],
    imagem: { src: "/fotos/frente-studio.jpg", alt: "Interior de arquitetura contemporânea", mockup: true },
  },
  {
    slug: "design",
    nome: "Fatto3 Design",
    resumo: "Mobiliário e soluções especiais.",
    descricao: [
      "A frente Design desenvolve mobiliário e peças especiais, de edição limitada ou feitas sob encomenda.",
      "O trabalho parte do desenho da peça, passa por protótipos e termina na escolha de materiais e acabamentos.",
    ],
    servicos: ["Mobiliário especial", "Soluções sob medida"],
    imagem: { src: "/fotos/frente-design.jpg", alt: "Peça de mobiliário de design", mockup: true },
  },
];
