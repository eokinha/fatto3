import type { PaginaHome, PaginaProcesso, PaginaSobre } from "./types";

// Textos das páginas Home, Sobre e Processo. Sem dados reais da empresa (sem sócios, endereço, CNPJ, telefone,
// clientes ou prêmios). As fotos são de banco de imagens (public/fotos/CREDITOS.md) até o cliente enviar as dele.
// (sem sócios, endereço, CNPJ, telefone, clientes ou prêmios).

export const paginaHome: PaginaHome = {
  eyebrow: "DESIGN E ARQUITETURA",
  intro: "Móveis planejados, interiores e mobiliário especial, em três frentes: Home, Studio e Design.",
  imagem: { src: "/fotos/abertura.jpg", alt: "Sala de estar com marcenaria e luz natural", mockup: true },
  manifesto: {
    rotulo: "O ESTILO FATTO3",
    texto: [
      "Móveis planejados, interiores e mobiliário especial, desenhados com atenção às proporções, aos materiais e aos acabamentos.",
    ],
  },
};

export const paginaSobre: PaginaSobre = {
  titulo: "A marca Fatto3",
  imagem: { src: "/fotos/sobre.jpg", alt: "Ferramentas de marcenaria organizadas na parede de uma oficina", mockup: true },
  historia: [
    "A Fatto3 é uma marca de design e arquitetura com três frentes que se complementam: Home (móveis planejados), Studio (arquitetura e interiores) e Design (mobiliário especial).",
  ],
  principios: [
    { titulo: "Desenho com intenção", texto: "Cada decisão de projeto tem um motivo claro." },
    { titulo: "Materiais honestos", texto: "Acabamentos escolhidos pela durabilidade e pela beleza." },
    { titulo: "Cuidado até o fim", texto: "Acompanhamento da ideia até a entrega." },
  ],
};

export const paginaProcesso: PaginaProcesso = {
  titulo: "Do briefing ao pós-venda",
  intro: "Como a Fatto3 conduz um projeto em oito etapas, do briefing ao pós-venda.",
  imagem: { src: "/fotos/processo.jpg", alt: "Mãos desenhando uma planta sobre a mesa de projeto", mockup: true },
};
