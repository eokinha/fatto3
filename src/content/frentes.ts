import type { Frente } from "./types";

// TEXTOS DE MOCKUP: exemplos para validar o layout, escritos sem dados reais da empresa.
// O cliente fornece o conteúdo final. As imagens são fotos de banco de imagens, provisórias (public/fotos/, créditos em CREDITOS.md).

export const frentes: Frente[] = [
  {
    slug: "home",
    nome: "Fatto3 Home",
    resumo: "Móveis planejados e soluções residenciais.",
    descricao: [
      "[Mockup] A frente Home cuida do interior da casa: cozinhas, closets, home offices e áreas de estar pensados para a rotina de quem vive nelas. Este texto é um exemplo para testar o layout.",
      "[Mockup] Cada peça é desenhada sob medida, com atenção a proporções, encaixes e acabamentos. O texto final desta página será escrito pela equipe e pelo cliente.",
      "[Mockup] Aqui entrará a explicação de como a frente trabalha com marcenaria, fornecedores e prazos. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Móveis planejados", "Soluções residenciais"],
    imagem: { src: "/fotos/frente-home.jpg", alt: "Foto de exemplo de banco de imagens: ambiente com móveis planejados", mockup: true },
  },
  {
    slug: "studio",
    nome: "Fatto3 Studio",
    resumo: "Arquitetura, interiores, consultoria e projetos.",
    descricao: [
      "[Mockup] A frente Studio reúne arquitetura e interiores: do primeiro estudo de ocupação do espaço ao projeto executivo. Este texto é um exemplo para testar o layout.",
      "[Mockup] A consultoria atende quem já tem um projeto em andamento e precisa de uma segunda opinião técnica. O texto final desta página virá do cliente.",
      "[Mockup] Aqui entrará a descrição de como o Studio organiza plantas, cortes, detalhamentos e acompanhamento de obra. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Arquitetura", "Interiores", "Consultoria", "Projetos"],
    imagem: { src: "/fotos/frente-studio.jpg", alt: "Foto de exemplo de banco de imagens: interior de arquitetura contemporânea", mockup: true },
  },
  {
    slug: "design",
    nome: "Fatto3 Design",
    resumo: "Mobiliário e soluções especiais.",
    descricao: [
      "[Mockup] A frente Design desenvolve mobiliário e peças especiais, de edição limitada ou feitas sob encomenda. Este texto é um exemplo para testar o layout.",
      "[Mockup] O trabalho parte do desenho da peça, passa por protótipos e termina na escolha de materiais e acabamentos. O texto final será definido pelo cliente.",
      "[Mockup] Aqui entrará a apresentação das linhas de produto e das parcerias de produção. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Mobiliário especial", "Soluções sob medida"],
    imagem: { src: "/fotos/frente-design.jpg", alt: "Foto de exemplo de banco de imagens: peça de mobiliário de design", mockup: true },
  },
];
