import type { PaginaHome, PaginaProcesso, PaginaSobre } from "./types";

// TEXTOS DE MOCKUP das páginas Home, Sobre e Processo. Sem dados reais da empresa
// (sem sócios, endereço, CNPJ, telefone, clientes ou prêmios).

export const paginaHome: PaginaHome = {
  eyebrow: "DESIGN E ARQUITETURA",
  intro: "[Mockup] Frase de apresentação da FATTO: móveis planejados, interiores e mobiliário especial. Texto de exemplo, a ser trocado pelo texto do cliente.",
  imagem: { src: "/mockup/abertura.svg", alt: "Mockup: ilustração esquemática de abertura da home", mockup: true },
  manifesto: {
    rotulo: "O ESTILO FATTO",
    texto: [
      "[Mockup] Espaço para o manifesto da marca: o que a FATTO acredita sobre morar bem, sobre materiais e sobre cuidado com o detalhe.",
      "[Mockup] Este parágrafo é só um exemplo de como o texto vai aparecer na página. A redação final será do cliente.",
    ],
  },
};

export const paginaSobre: PaginaSobre = {
  titulo: "A marca FATTO",
  imagem: { src: "/mockup/sobre.svg", alt: "Mockup: ilustração esquemática da página sobre", mockup: true },
  historia: [
    "[Mockup] Aqui entrará a história da marca: como começou, o que a move e como as três frentes se complementam. Este texto é um exemplo e não descreve a empresa real.",
    "[Mockup] Datas, nomes, cidades e números serão informados pelo cliente. Até lá, nada neste texto deve ser tratado como informação oficial.",
  ],
  principios: [
    { titulo: "Desenho com intenção", texto: "[Mockup] Exemplo de princípio: cada decisão de projeto tem um motivo claro." },
    { titulo: "Materiais honestos", texto: "[Mockup] Exemplo de princípio: acabamentos escolhidos pela durabilidade e pela beleza." },
    { titulo: "Cuidado até o fim", texto: "[Mockup] Exemplo de princípio: acompanhamento da ideia até a entrega." },
  ],
};

export const paginaProcesso: PaginaProcesso = {
  titulo: "Do briefing ao pós-venda",
  intro: "[Mockup] Resumo de como a FATTO conduz um projeto em oito etapas. Texto de exemplo, a ser trocado pelo texto do cliente.",
  imagem: { src: "/mockup/processo.svg", alt: "Mockup: ilustração esquemática da página processo", mockup: true },
};
