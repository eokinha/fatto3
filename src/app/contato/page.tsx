import type { Metadata } from "next";
import { FormWhatsapp } from "@/components/form-whatsapp";
import { TituloPagina } from "@/components/titulo-secao";
import { site } from "@/content";

export const metadata: Metadata = { title: "Contato e orçamento" };

export default function ContatoPage() {
  const { contato, redes } = site;
  const temCanais = contato.email || contato.telefone || contato.endereco || redes.length > 0;
  return (
    <>
      <TituloPagina eyebrow="CONTATO" titulo="Peça um orçamento">
        Conte sobre o projeto. O WhatsApp abre com a mensagem pronta e a conversa segue por lá.
      </TituloPagina>
      <section className="mx-auto grid max-w-[1360px] gap-14 px-6 md:grid-cols-12 md:gap-12 md:px-12">
        <div className="md:col-span-7">
          {!contato.whatsapp && (
            <p role="note" className="mb-8 border border-line p-4 text-sm text-muted">
              Número de WhatsApp ainda não configurado (variável NEXT_PUBLIC_WHATSAPP_NUMBER). O formulário fica desabilitado até lá.
            </p>
          )}
          <FormWhatsapp numero={contato.whatsapp} />
        </div>
        {temCanais && (
          <ul className="space-y-3 border-t border-line pt-6 text-sm text-muted md:col-span-4 md:col-start-9 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            {contato.email && <li><a className="underline" href={`mailto:${contato.email}`}>{contato.email}</a></li>}
            {contato.telefone && <li>{contato.telefone}</li>}
            {contato.endereco && <li>{contato.endereco}</li>}
            {redes.map((r) => (
              <li key={r.rede}><a className="underline" href={r.url} rel="noopener noreferrer" target="_blank">{r.rede}</a></li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
