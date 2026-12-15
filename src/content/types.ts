/**
 * Modelo de conteúdo do site FATTO.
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
  /** Nome de marca, ex.: "FATTO HOME". */
  nome: string;
  /** Uma linha, usada em cards e metadata. */
  resumo: string;
  /** Parágrafos da página da frente. */
  descricao: string[];
  /** O que a frente entrega (lista curta, texto da equipe). */
  servicos: string[];
};

export type Imagem = {
  /** Caminho em /public ou URL. Vazio = placeholder visual. */
  src?: string;
  alt: string;
  largura?: number;
  altura?: number;
  legenda?: string;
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
