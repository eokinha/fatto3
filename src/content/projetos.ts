import type { Frente, Imagem, Projeto } from "./types";

// PROJETOS DE MOCKUP. Nenhum destes cases é um trabalho real da Fatto3: títulos, textos,
// materiais e imagens são exemplos para validar layout, filtro e galeria. `rascunho: true`
// mantém todos fora do sitemap e com noindex. Substituir pelos cases reais do cliente.
// As imagens são FOTOS DE BANCO DE IMAGENS (Unsplash License), em public/fotos/, com autor e
// link em public/fotos/CREDITOS.md. NÃO são trabalhos da Fatto3 até o cliente confirmar.

const AVISO = "[Mockup] Texto de exemplo para testar o layout. Este projeto é fictício e não faz parte do portfólio real da Fatto3.";

/** Arquivos que são render 3D (os demais são fotografias). */
const RENDERS = new Set(["home-closet-do-casal-3"]);

function imagens(frente: Frente["slug"], slug: string, titulo: string): Imagem[] {
  return [1, 2, 3].map((n) => {
    const arquivo = `${frente}-${slug}-${n}`;
    const render = RENDERS.has(arquivo);
    return {
      src: `/fotos/${arquivo}.jpg`,
      alt: `${render ? "Render 3D" : "Foto"} de exemplo de banco de imagens, ${titulo.toLowerCase()}, vista ${n}`,
      mockup: true,
      render,
    };
  });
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
    slug: "mockup-cozinha-integrada",
    titulo: "Cozinha integrada",
    frente: "home",
    resumo: "[Mockup] Cozinha com marcenaria contínua e bancada ampla, aberta para a sala.",
    tipologia: "Cozinha",
    escopo: "Marcenaria completa",
    materiais: ["Laminado fosco", "MDF claro", "Metal escovado"],
    destaque: true,
    tags: ["cozinha", "marcenaria"],
  },
  {
    slug: "mockup-closet-do-casal",
    titulo: "Closet do casal",
    frente: "home",
    resumo: "[Mockup] Closet com módulos altos, gavetas e nichos iluminados.",
    tipologia: "Closet",
    escopo: "Marcenaria e iluminação",
    materiais: ["MDF amadeirado", "Espelho", "Perfil de alumínio"],
    destaque: false,
    tags: ["closet", "armário"],
  },
  {
    slug: "mockup-home-office-sob-medida",
    titulo: "Home office sob medida",
    frente: "home",
    resumo: "[Mockup] Escritório em casa com bancada, estante e armários integrados.",
    tipologia: "Home office",
    escopo: "Marcenaria e layout",
    materiais: ["MDF claro", "Laminado", "Ferragens pretas"],
    destaque: false,
    tags: ["home office", "estante"],
  },
  {
    slug: "mockup-living-com-painel",
    titulo: "Living com painel",
    frente: "home",
    resumo: "[Mockup] Sala de estar com painel ripado, rack suspenso e nichos.",
    tipologia: "Sala de estar",
    escopo: "Painel e rack",
    materiais: ["Madeira ripada", "Laminado fosco", "Fita de LED"],
    destaque: false,
    tags: ["sala", "painel"],
  },
  {
    slug: "mockup-apartamento-reforma",
    titulo: "Apartamento, reforma completa",
    frente: "studio",
    resumo: "[Mockup] Reforma de apartamento com nova planta, integração e iluminação.",
    tipologia: "Reforma residencial",
    escopo: "Projeto de arquitetura e interiores",
    materiais: ["Porcelanato", "Madeira", "Pintura mineral"],
    destaque: true,
    tags: ["reforma", "interiores"],
  },
  {
    slug: "mockup-casa-de-campo-conceito",
    titulo: "Casa de campo, estudo conceitual",
    frente: "studio",
    resumo: "[Mockup] Estudo de implantação e volumetria para uma casa de campo.",
    tipologia: "Residência unifamiliar",
    escopo: "Estudo preliminar",
    materiais: ["Concreto aparente", "Madeira", "Vidro"],
    destaque: false,
    tags: ["arquitetura", "conceito"],
  },
  {
    slug: "mockup-escritorio-corporativo",
    titulo: "Escritório corporativo",
    frente: "studio",
    resumo: "[Mockup] Planta de escritório com áreas de trabalho, reunião e convivência.",
    tipologia: "Escritório",
    escopo: "Projeto de interiores",
    materiais: ["Carpete modular", "Vidro", "Laminado"],
    destaque: false,
    tags: ["corporativo", "interiores"],
  },
  {
    slug: "mockup-loja-conceito",
    titulo: "Loja conceito",
    frente: "studio",
    resumo: "[Mockup] Projeto de loja com circulação clara, vitrine e áreas de exposição.",
    tipologia: "Comercial",
    escopo: "Arquitetura e comunicação visual",
    materiais: ["Metal", "Madeira clara", "Pedra"],
    destaque: true,
    tags: ["comercial", "varejo"],
  },
  {
    slug: "mockup-mesa-de-jantar",
    titulo: "Mesa de jantar",
    frente: "design",
    resumo: "[Mockup] Mesa em madeira maciça com tampo contínuo e pés inclinados.",
    tipologia: "Mesa",
    escopo: "Peça sob encomenda",
    materiais: ["Madeira maciça", "Óleo natural"],
    destaque: true,
    tags: ["mesa", "madeira"],
  },
  {
    slug: "mockup-poltrona-modular",
    titulo: "Poltrona modular",
    frente: "design",
    resumo: "[Mockup] Poltrona com módulos que se combinam em diferentes arranjos.",
    tipologia: "Poltrona",
    escopo: "Linha em desenvolvimento",
    materiais: ["Tecido bouclé", "Madeira", "Espuma de alta densidade"],
    destaque: false,
    tags: ["poltrona", "estofado"],
  },
  {
    slug: "mockup-estante-escultural",
    titulo: "Estante escultural",
    frente: "design",
    resumo: "[Mockup] Estante com prateleiras de alturas variadas, pensada como peça de destaque.",
    tipologia: "Estante",
    escopo: "Peça de edição limitada",
    materiais: ["MDF laqueado", "Metal"],
    destaque: false,
    tags: ["estante", "escultura"],
  },
  {
    slug: "mockup-aparador-suspenso",
    titulo: "Aparador suspenso",
    frente: "design",
    resumo: "[Mockup] Aparador leve, fixado na parede, com portas de correr.",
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
  descricao: [
    AVISO,
    `[Mockup] Aqui entrará a descrição do projeto: ${e.tipologia.toLowerCase()}, com foco em ${e.escopo.toLowerCase()}. O texto real, com decisões de projeto e resultado, será fornecido pelo cliente.`,
  ],
  materiais: e.materiais.map((m) => `${m} (mockup)`),
  ficha: [
    { rotulo: "Status", valor: "Mockup, projeto fictício" },
    { rotulo: "Tipologia", valor: e.tipologia },
    { rotulo: "Escopo", valor: e.escopo },
    { rotulo: "Área", valor: "[a definir]" },
  ],
  imagens: imagens(e.frente, e.slug.replace("mockup-", ""), e.titulo),
  destaque: e.destaque,
  tags: e.tags,
  rascunho: true,
}));
