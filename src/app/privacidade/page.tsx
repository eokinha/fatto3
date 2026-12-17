import type { Metadata } from "next";
import Link from "next/link";
import { DADOS_PENDENTES as d, PaginaLegal } from "@/components/pagina-legal";
import { site } from "@/content";

export const metadata: Metadata = { title: "Política de Privacidade (rascunho)", robots: { index: false } };

export default function PrivacidadePage() {
  return (
    <PaginaLegal eyebrow="PRIVACIDADE" titulo="Política de Privacidade">
      <p>
        Esta política explica como o site {site.nome} trata dados pessoais. Ela descreve o que o site faz hoje, e será atualizada se isso mudar.
      </p>

      <h2>Quem é o responsável</h2>
      <p>
        {d.controlador}, CNPJ {d.cnpj}. Contato para assuntos de privacidade: {d.contatoPrivacidade}.
      </p>

      <h2>Quais dados o site coleta</h2>
      <p>
        O site <strong>não guarda dados</strong> em servidor próprio, não tem cadastro, login nem banco de dados de visitantes. Os únicos dados informados
        pelo visitante são os do formulário de contato, e só se ele decidir enviá-lo:
      </p>
      <ul>
        <li>nome;</li>
        <li>interesse (HOME, STUDIO, DESIGN ou &quot;ainda não sei&quot;);</li>
        <li>telefone e e-mail, que são opcionais;</li>
        <li>a mensagem escrita sobre o projeto.</li>
      </ul>

      <h2>O que acontece com os dados do formulário</h2>
      <p>
        Ao clicar em enviar, o navegador do visitante monta a mensagem e abre o <strong>WhatsApp</strong> com o texto pronto. Os dados <strong>ficam
        apenas no WhatsApp</strong>: o site não os recebe, não os armazena e não os repassa a terceiros. A mensagem só é enviada à Fatto3 se o visitante
        confirmar o envio dentro do WhatsApp. Esse envio passa a seguir os termos e a política de privacidade do WhatsApp (Meta), que são independentes
        desta política.
      </p>
      <p>A Fatto3 usa a conversa recebida para responder ao pedido de orçamento e dar andamento ao atendimento. [Confirmar com o jurídico a base legal e o prazo de guarda das conversas.]</p>

      <h2>Cookies e análise de acesso</h2>
      <p>
        O site <strong>não usa ferramentas de análise (analytics)</strong> nem cookies de publicidade. Essa decisão pode mudar; se mudar, esta política e
        o aviso de cookies serão atualizados antes. Detalhes na página <Link className="underline" href="/cookies">Cookies</Link>.
      </p>

      <h2>Registros técnicos da hospedagem</h2>
      <p>
        Como em qualquer site, o servidor onde ele estiver hospedado pode registrar dados técnicos de acesso (como endereço IP, data e página
        solicitada) para segurança e funcionamento. [A hospedagem ainda não foi definida: o time deve confirmar quem registra esses dados e por quanto
        tempo.]
      </p>

      <h2>Direitos do titular</h2>
      <p>
        A Lei Geral de Proteção de Dados (Lei 13.709/2018) prevê direitos como confirmação de tratamento, acesso, correção, eliminação e informação sobre
        compartilhamento. Para exercê-los em relação a dados que a Fatto3 tenha recebido pelo WhatsApp, escreva para {d.contatoPrivacidade}.
      </p>

      <h2>Alterações</h2>
      <p>Esta política pode ser atualizada. A versão em vigor é a publicada nesta página.</p>
    </PaginaLegal>
  );
}
