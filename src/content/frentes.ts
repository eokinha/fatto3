import type { Frente } from "./types";

// TEXTOS DE MOCKUP: exemplos para validar o layout, escritos sem dados reais da empresa.
// O cliente fornece o conteúdo final. As imagens são ilustrações provisórias (public/mockup/).

export const frentes: Frente[] = [
  {
    slug: "home",
    nome: "FATTO HOME",
    resumo: "Móveis planejados e soluções residenciais.",
    descricao: [
      "[Mockup] A frente Home cuida do interior da casa: cozinhas, closets, home offices e áreas de estar pensados para a rotina de quem vive nelas. Este texto é um exemplo para testar o layout.",
      "[Mockup] Cada peça é desenhada sob medida, com atenção a proporções, encaixes e acabamentos. O texto final desta página será escrito pela equipe e pelo cliente.",
      "[Mockup] Aqui entrará a explicação de como a frente trabalha com marcenaria, fornecedores e prazos. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Móveis planejados", "Soluções residenciais"],
    imagem: { src: "/mockup/frente-home.svg", alt: "Mockup: ilustração esquemática de móveis planejados", mockup: true },
  },
  {
    slug: "studio",
    nome: "FATTO STUDIO",
    resumo: "Arquitetura, interiores, consultoria e projetos.",
    descricao: [
      "[Mockup] A frente Studio reúne arquitetura e interiores: do primeiro estudo de ocupação do espaço ao projeto executivo. Este texto é um exemplo para testar o layout.",
      "[Mockup] A consultoria atende quem já tem um projeto em andamento e precisa de uma segunda opinião técnica. O texto final desta página virá do cliente.",
      "[Mockup] Aqui entrará a descrição de como o Studio organiza plantas, cortes, detalhamentos e acompanhamento de obra. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Arquitetura", "Interiores", "Consultoria", "Projetos"],
    imagem: { src: "/mockup/frente-studio.svg", alt: "Mockup: ilustração esquemática de planta de arquitetura", mockup: true },
  },
  {
    slug: "design",
    nome: "FATTO DESIGN",
    resumo: "Mobiliário e soluções especiais.",
    descricao: [
      "[Mockup] A frente Design desenvolve mobiliário e peças especiais, de edição limitada ou feitas sob encomenda. Este texto é um exemplo para testar o layout.",
      "[Mockup] O trabalho parte do desenho da peça, passa por protótipos e termina na escolha de materiais e acabamentos. O texto final será definido pelo cliente.",
      "[Mockup] Aqui entrará a apresentação das linhas de produto e das parcerias de produção. Por enquanto, é apenas texto de exemplo.",
    ],
    servicos: ["Mobiliário especial", "Soluções sob medida"],
    imagem: { src: "/mockup/frente-design.svg", alt: "Mockup: ilustração esquemática de mobiliário", mockup: true },
  },
];
