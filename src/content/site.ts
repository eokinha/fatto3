import type { Site } from "./types";

export const site: Site = {
  nome: "Fatto3",
  descricao: "Design e arquitetura: móveis planejados, interiores e mobiliário especial.",
  // Textos e imagens atuais são de MOCKUP. Passar para false só quando o conteúdo do cliente entrar.
  mockup: true,
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  // Vazio = não aparece no site. O WhatsApp vem da variável de ambiente
  // NEXT_PUBLIC_WHATSAPP_NUMBER (só dígitos, com país e DDD, ex.: 5511999999999).
  contato: {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || undefined,
  },
  // Redes sociais: lista a definir pelo time. Basta preencher; todas aparecem no rodapé.
  // Exemplo: { rede: "Instagram", url: "https://www.instagram.com/<perfil>" },
  redes: [],
};

export type NavItem = { href: string; rotulo: string };

/** Links legais do rodapé (fora do menu principal). */
export const legal: NavItem[] = [
  { href: "/privacidade", rotulo: "Privacidade" },
  { href: "/cookies", rotulo: "Cookies" },
];

export const navegacao: NavItem[] = [
  { href: "/frentes/home", rotulo: "Home" },
  { href: "/frentes/studio", rotulo: "Studio" },
  { href: "/frentes/design", rotulo: "Design" },
  { href: "/portfolio", rotulo: "Portfólio" },
  { href: "/processo", rotulo: "Processo" },
  { href: "/sobre", rotulo: "Sobre" },
  { href: "/contato", rotulo: "Contato" },
];
