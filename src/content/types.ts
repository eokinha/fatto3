/**
 * Modelo de conteúdo do site Fatto3.
 *
 * Regra: todo conteúdo editorial vive em `src/content/` como dados tipados.
 * As páginas só leem desses dados. Trocar o armazenamento (CMS, Supabase)
 * depois exige mudar apenas `src/content/index.ts`.
 */

/** Categorias do site = as três frentes do briefing. */
export const FRENTE_SLUGS = ["home", "studio", "design"] as const;
export type FrenteSlug = (typeof FRENTE_SLUGS)[number];

export type Frente = {
  slug: FrenteSlug;
  /** Nome de marca, ex.: "Fatto3 Home". */
  nome: string;
  /** Uma linha, usada em cards e metadata. */
  resumo: string;
  /** Parágrafos da página da frente. */
  descricao: string[];
  /** O que a frente entrega (lista curta, texto da equipe). */
  servicos: string[];
  /** Imagem de abertura da página da frente e do card da Home. */
  imagem: Imagem;
};

export type Imagem = {
  /** Caminho em /public ou URL. Vazio = placeholder visual. */
  src?: string;
  alt: string;
  largura?: number;
  altura?: number;
  legenda?: string;
  /** true = imagem provisória de exemplo (foto de banco de imagens). Mostra o selo de exemplo. */
  mockup?: boolean;
  /** true = render 3D (o padrão é fotografia). Só muda o texto do selo. */
  render?: boolean;
};

export type FichaItem = { rotulo: string; valor: string };

export type Projeto = {
  slug: string;
  titulo: string;
  frente: FrenteSlug;
  ano?: number;
  local?: string;
  /** Resumo curto para cards e metadata. */
  resumo: string;
  /** Texto longo da página do projeto, um item por parágrafo. */
  descricao: string[];
  materiais: string[];
  ficha: FichaItem[];
  /** A primeira imagem é a capa. */
  imagens: Imagem[];
  /** Aparece na Home. */
  destaque: boolean;
  /** Termos livres (reservado para filtros futuros). */
  tags: string[];
  /** true enquanto o texto/foto não for o definitivo do cliente. */
  rascunho: boolean;
};

export type EtapaProcesso = {
  ordem: number;
  slug: string;
  titulo: string;
  descricao: string;
};

export type LinkSocial = { rede: string; url: string };

export type Site = {
  nome: string;
  descricao: string;
  /**
   * true enquanto textos e imagens forem de mockup: mostra a faixa de aviso
   * em todas as páginas. Só vira false quando o conteúdo do cliente entrar.
   */
  mockup: boolean;
  /** URL pública, sem barra final. Vem de NEXT_PUBLIC_SITE_URL. */
  url: string;
  contato: {
    email?: string;
    telefone?: string;
    whatsapp?: string;
    endereco?: string;
  };
  redes: LinkSocial[];
};

/** Texto e imagem das páginas que não são listas (Home, Sobre, Processo). */
export type PaginaHome = {
  eyebrow: string;
  intro: string;
  imagem: Imagem;
  manifesto: { rotulo: string; texto: string[] };
};

export type PaginaSobre = {
  titulo: string;
  imagem: Imagem;
  historia: string[];
  principios: { titulo: string; texto: string }[];
};

export type PaginaProcesso = {
  titulo: string;
  intro: string;
  imagem: Imagem;
};
