import type { Frente, Imagem, Projeto } from "./types";

// PROJETOS PROVISÓRIOS. Nenhum destes cases é um trabalho real da Fatto3 confirmado: títulos, textos e
// materiais são genéricos, só para o portfólio ter conteúdo. `rascunho: true` mantém todos fora do sitemap
// e com noindex. As imagens são fotos de banco de imagens (Unsplash License) em public/fotos/, com autor e
// link em public/fotos/CREDITOS.md. Substituir pelos cases e fotos reais do cliente antes de publicar.

function imagens(frente: Frente["slug"], slug: string, titulo: string): Imagem[] {
  return [1, 2, 3].map((n) => ({
    src: `/fotos/${frente}-${slug}-${n}.jpg`,
    alt: `${titulo}, vista ${n}`,
    // true = foto de banco de imagens, ainda não é trabalho confirmado da Fatto3 (não aparece no site).
    mockup: true,
  }));
}

type Entrada = {
  slug: string;
  titulo: string;
  frente: Projeto["frente"];
  resumo: string;
  tipologia: string;
  escopo: string;
  materiais: string[];
  destaque: boolean;
  tags: string[];
};

const entradas: Entrada[] = [
  {
    slug: "cozinha-integrada",
    titulo: "Cozinha integrada",
    frente: "home",
    resumo: "Cozinha com marcenaria contínua e bancada ampla, aberta para a sala.",
    tipologia: "Cozinha",
    escopo: "Marcenaria completa",
    materiais: ["Laminado fosco", "MDF claro", "Metal escovado"],
    destaque: true,
    tags: ["cozinha", "marcenaria"],
  },
  {
    slug: "closet-do-casal",
    titulo: "Closet do casal",
    frente: "home",
    resumo: "Closet com módulos altos, gavetas e nichos iluminados.",
    tipologia: "Closet",
    escopo: "Marcenaria e iluminação",
    materiais: ["MDF amadeirado", "Espelho", "Perfil de alumínio"],
    destaque: false,
    tags: ["closet", "armário"],
  },
  {
    slug: "home-office-sob-medida",
    titulo: "Home office sob medida",
    frente: "home",
    resumo: "Escritório em casa com bancada, estante e armários integrados.",
    tipologia: "Home office",
    escopo: "Marcenaria e layout",
    materiais: ["MDF claro", "Laminado", "Ferragens pretas"],
    destaque: false,
    tags: ["home office", "estante"],
  },
  {
    slug: "living-com-painel",
    titulo: "Living com painel",
    frente: "home",
    resumo: "Sala de estar com painel ripado, rack suspenso e nichos.",
    tipologia: "Sala de estar",
    escopo: "Painel e rack",
    materiais: ["Madeira ripada", "Laminado fosco", "Fita de LED"],
    destaque: false,
    tags: ["sala", "painel"],
  },
  {
    slug: "apartamento-reforma",
    titulo: "Apartamento, reforma completa",
    frente: "studio",
    resumo: "Reforma de apartamento com nova planta, integração e iluminação.",
    tipologia: "Reforma residencial",
    escopo: "Projeto de arquitetura e interiores",
    materiais: ["Porcelanato", "Madeira", "Pintura mineral"],
    destaque: true,
    tags: ["reforma", "interiores"],
  },
  {
    slug: "casa-de-campo-conceito",
    titulo: "Casa de campo, estudo conceitual",
    frente: "studio",
    resumo: "Estudo de implantação e volumetria para uma casa de campo.",
    tipologia: "Residência unifamiliar",
    escopo: "Estudo preliminar",
    materiais: ["Concreto aparente", "Madeira", "Vidro"],
    destaque: false,
    tags: ["arquitetura", "conceito"],
  },
  {
    slug: "escritorio-corporativo",
    titulo: "Escritório corporativo",
    frente: "studio",
    resumo: "Planta de escritório com áreas de trabalho, reunião e convivência.",
    tipologia: "Escritório",
    escopo: "Projeto de interiores",
    materiais: ["Carpete modular", "Vidro", "Laminado"],
    destaque: false,
    tags: ["corporativo", "interiores"],
  },
  {
    slug: "loja-conceito",
    titulo: "Loja conceito",
    frente: "studio",
    resumo: "Projeto de loja com circulação clara, vitrine e áreas de exposição.",
    tipologia: "Comercial",
    escopo: "Arquitetura e comunicação visual",
    materiais: ["Metal", "Madeira clara", "Pedra"],
    destaque: true,
    tags: ["comercial", "varejo"],
  },
  {
    slug: "mesa-de-jantar",
    titulo: "Mesa de jantar",
    frente: "design",
    resumo: "Mesa em madeira maciça com tampo contínuo e pés inclinados.",
    tipologia: "Mesa",
    escopo: "Peça sob encomenda",
    materiais: ["Madeira maciça", "Óleo natural"],
    destaque: true,
    tags: ["mesa", "madeira"],
  },
  {
    slug: "poltrona-modular",
    titulo: "Poltrona modular",
    frente: "design",
    resumo: "Poltrona com módulos que se combinam em diferentes arranjos.",
    tipologia: "Poltrona",
    escopo: "Linha em desenvolvimento",
    materiais: ["Tecido bouclé", "Madeira", "Espuma de alta densidade"],
    destaque: false,
    tags: ["poltrona", "estofado"],
  },
  {
    slug: "estante-escultural",
    titulo: "Estante escultural",
    frente: "design",
    resumo: "Estante com prateleiras de alturas variadas, pensada como peça de destaque.",
    tipologia: "Estante",
    escopo: "Peça de edição limitada",
    materiais: ["MDF laqueado", "Metal"],
    destaque: false,
    tags: ["estante", "escultura"],
  },
  {
    slug: "aparador-suspenso",
    titulo: "Aparador suspenso",
    frente: "design",
    resumo: "Aparador leve, fixado na parede, com portas de correr.",
    tipologia: "Aparador",
    escopo: "Peça sob medida",
    materiais: ["MDF laminado", "Metal escovado"],
    destaque: false,
    tags: ["aparador", "suspenso"],
  },
];

export const projetos: Projeto[] = entradas.map((e) => ({
  slug: e.slug,
  titulo: e.titulo,
  frente: e.frente,
  resumo: e.resumo,
  descricao: [],
  materiais: e.materiais,
  ficha: [
    { rotulo: "Tipologia", valor: e.tipologia },
    { rotulo: "Escopo", valor: e.escopo },
  ],
  imagens: imagens(e.frente, e.slug, e.titulo),
  destaque: e.destaque,
  tags: e.tags,
  rascunho: true,
}));
