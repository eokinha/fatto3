import type { PaginaHome, PaginaProcesso, PaginaSobre } from "./types";

// TEXTOS DE MOCKUP das páginas Home, Sobre e Processo. Sem dados reais da empresa
// As fotos de Home, Sobre e Processo são de banco de imagens (public/fotos/CREDITOS.md), exemplos até o cliente enviar as dele.
// (sem sócios, endereço, CNPJ, telefone, clientes ou prêmios).

export const paginaHome: PaginaHome = {
  eyebrow: "DESIGN E ARQUITETURA",
  intro: "[Mockup] Frase de apresentação da Fatto3: móveis planejados, interiores e mobiliário especial. Texto de exemplo, a ser trocado pelo texto do cliente.",
  imagem: { src: "/fotos/abertura.jpg", alt: "Foto de exemplo de banco de imagens: sala de estar com marcenaria e luz natural", mockup: true },
  manifesto: {
    rotulo: "O ESTILO FATTO3",
    texto: [
      "[Mockup] Espaço para o manifesto da marca: o que a Fatto3 acredita sobre morar bem, sobre materiais e sobre cuidado com o detalhe.",
      "[Mockup] Este parágrafo é só um exemplo de como o texto vai aparecer na página. A redação final será do cliente.",
    ],
  },
};

export const paginaSobre: PaginaSobre = {
  titulo: "A marca Fatto3",
  imagem: { src: "/fotos/sobre.jpg", alt: "Foto de exemplo de banco de imagens: ferramentas de marcenaria organizadas na parede de uma oficina", mockup: true },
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
  intro: "[Mockup] Resumo de como a Fatto3 conduz um projeto em oito etapas. Texto de exemplo, a ser trocado pelo texto do cliente.",
  imagem: { src: "/fotos/processo.jpg", alt: "Foto de exemplo de banco de imagens: mãos desenhando uma planta sobre a mesa de projeto", mockup: true },
};
