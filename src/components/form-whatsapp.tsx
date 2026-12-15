"use client";

import Link from "next/link";
import { useState } from "react";
import { frentes } from "@/content/frentes";
import { LIMITE_MENSAGEM, linkWhatsapp } from "@/lib/whatsapp";

const campo = "mt-2 w-full border border-line bg-transparent px-4 py-3 text-base normal-case tracking-normal outline-none focus:border-foreground";
const rotulo = "block text-[11px] uppercase tracking-[0.2em] text-muted";

/**
 * Formulário sem backend: monta a mensagem e abre o WhatsApp.
 * Nada é gravado em servidor. O envio acontece dentro do WhatsApp, por quem o visitante usa.
 */
export function FormWhatsapp({ numero }: { numero?: string }) {
  const [erro, setErro] = useState<string | null>(null);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const texto = (nome: string) => String(d.get(nome) ?? "");
    const url = linkWhatsapp(numero, {
      nome: texto("nome"),
      interesse: texto("interesse"),
      telefone: texto("telefone"),
      email: texto("email"),
      mensagem: texto("mensagem"),
    });
    if (!url) {
      setErro("O canal de WhatsApp ainda não está configurado.");
      return;
    }
    setErro(null);
    // Com "noopener" o window.open devolve sempre null, então desligamos o opener depois.
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    else window.location.href = url; // pop-up bloqueado: abre na mesma aba
  }

  return (
    <form onSubmit={enviar} className="space-y-6">
      <label className={rotulo}>
        Nome
        <input name="nome" required autoComplete="name" className={campo} />
      </label>
      <label className={rotulo}>
        Interesse
        <select name="interesse" required defaultValue="" className={campo}>
          <option value="" disabled>
            Selecione
          </option>
          {frentes.map((f) => (
            <option key={f.slug} value={f.nome}>
              {f.nome}: {f.resumo}
            </option>
          ))}
          <option value="Ainda não sei">Ainda não sei</option>
        </select>
      </label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={rotulo}>
          Telefone (opcional)
          <input name="telefone" type="tel" autoComplete="tel" className={campo} />
        </label>
        <label className={rotulo}>
          E-mail (opcional)
          <input name="email" type="email" autoComplete="email" className={campo} />
        </label>
      </div>
      <label className={rotulo}>
        Conte sobre o projeto
        <textarea name="mensagem" required rows={5} maxLength={LIMITE_MENSAGEM} className={campo} />
      </label>

      {erro && (
        <p role="alert" className="text-sm text-red-700">
          {erro}
        </p>
      )}
      <button
        type="submit"
        disabled={!numero}
        className="border border-foreground px-8 py-4 text-[11px] tracking-[0.3em] transition-colors hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-foreground"
      >
        ENVIAR PELO WHATSAPP
      </button>
      <p className="text-xs text-muted">
        Ao enviar, o WhatsApp abre com a mensagem pronta. Os dados não ficam salvos neste site. Veja a{" "}
        <Link href="/privacidade" className="underline">
          Política de Privacidade
        </Link>
        .
      </p>
    </form>
  );
}
