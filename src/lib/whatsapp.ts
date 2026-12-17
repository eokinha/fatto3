export type PedidoOrcamento = {
  nome: string;
  interesse: string;
  telefone?: string;
  email?: string;
  mensagem: string;
};

export const LIMITE_MENSAGEM = 1000;

/** Texto da mensagem que será enviada pelo WhatsApp. */
export function montarMensagem(p: PedidoOrcamento): string {
  const linhas = [
    "Olá, Fatto3! Gostaria de pedir um orçamento.",
    "",
    `Nome: ${p.nome.trim()}`,
    `Interesse: ${p.interesse.trim()}`,
    p.telefone?.trim() ? `Telefone: ${p.telefone.trim()}` : null,
    p.email?.trim() ? `E-mail: ${p.email.trim()}` : null,
    "",
    p.mensagem.trim().slice(0, LIMITE_MENSAGEM),
  ];
  return linhas.filter((l) => l !== null).join("\n");
}

/** Link `wa.me` com a mensagem pronta. Devolve null se o número não for válido. */
export function linkWhatsapp(numero: string | undefined, p: PedidoOrcamento): string | null {
  const digitos = (numero ?? "").replace(/\D/g, "");
  // Número internacional: 10 a 15 dígitos (E.164).
  if (digitos.length < 10 || digitos.length > 15) return null;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(montarMensagem(p))}`;
}
