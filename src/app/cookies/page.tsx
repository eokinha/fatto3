import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/pagina-legal";
import { site } from "@/content";

export const metadata: Metadata = { title: "Aviso de Cookies (rascunho)", robots: { index: false } };

export default function CookiesPage() {
  return (
    <PaginaLegal eyebrow="COOKIES" titulo="Aviso de Cookies">
      <p>Cookies são pequenos arquivos que um site grava no navegador. Esta página diz o que o site {site.nome} faz hoje com eles.</p>

      <h2>Situação atual</h2>
      <ul>
        <li>O site <strong>não define cookies</strong> próprios nem de terceiros.</li>
        <li>Não há ferramenta de análise de acesso (analytics) nem publicidade. A decisão sobre analytics ainda está com o time.</li>
        <li>As fontes são entregues pelo próprio site, sem carregar recursos de terceiros para isso.</li>
        <li>Por isso, no momento <strong>não há banner de consentimento</strong>: não há o que consentir.</li>
      </ul>

      <h2>Link de saída para o WhatsApp</h2>
      <p>
        Ao enviar o formulário de contato, o visitante é levado ao WhatsApp, que é um serviço de terceiros e tem seus próprios cookies e política.
        Isso acontece fora deste site.
      </p>

      <h2>Se isso mudar</h2>
      <p>
        Se o site passar a usar analytics, vídeos incorporados, mapas ou qualquer recurso que grave cookies, será preciso atualizar esta página e
        incluir um banner que permita aceitar ou recusar os cookies não essenciais antes de eles serem gravados. [Revisão jurídica necessária nesse
        momento.]
      </p>

      <h2>Como controlar cookies no navegador</h2>
      <p>
        Todo navegador permite ver, bloquear e apagar cookies nas configurações de privacidade. Veja também a{" "}
        <Link className="underline" href="/privacidade">Política de Privacidade</Link>.
      </p>
    </PaginaLegal>
  );
}
