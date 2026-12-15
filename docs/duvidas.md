# Dúvidas e suposições para validar

## Formulário para WhatsApp

1. **Confirmar a forma.** Assumi: o formulário monta a mensagem e abre o WhatsApp (link `wa.me`), sem backend. A alternativa (enviar a um número via API do WhatsApp Business) exige conta Meta, servidor e custo; só vale se o time precisar de registro dos pedidos.
2. **Qual o número?** Formato com país e DDD (ex.: `5511999999999`). Entra pela variável `NEXT_PUBLIC_WHATSAPP_NUMBER`. Sem número, o formulário fica desabilitado.
3. **Registro dos pedidos.** Com essa forma, o único registro é a conversa no WhatsApp que recebe. Está ok? Alguém precisa copiar para um CRM ou planilha?
4. **Campos do formulário.** Hoje: nome, interesse (frente), telefone e e-mail opcionais, mensagem. Falta algum (cidade, prazo, orçamento estimado)?
5. **Privacidade e cookies (rascunho criado).** `/privacidade` e `/cookies` existem como rascunho para revisão jurídica, sem prometer conformidade. Faltam, para o jurídico preencher: razão social, CNPJ, e-mail de privacidade (`DADOS_PENDENTES` em `src/components/pagina-legal.tsx`), base legal e prazo de guarda das conversas, e quem registra logs de acesso na hospedagem. Se entrar analytics, mapas ou vídeos, é preciso rever os textos e criar banner de consentimento.

## Pendentes do planejamento

6. **Redes sociais:** quais perfis? O campo existe (`redes` em `src/content/site.ts`) e todas as preenchidas aparecem no rodapé.
7. **Fotos:** quem fornece, formato e prazo? Hoje os cards usam blocos neutros.
8. **Logotipo e manual de marca:** existe? Tipografia e paleta atuais são provisórias.

## Suposições minhas (corrigir se estiverem erradas)

9. URLs em português (`/portfolio`, `/processo`, `/sobre`, `/contato`) e site só em pt-BR.
10. Cada projeto pertence a uma só frente.
11. Quem edita o conteúdo depois: hoje, por arquivo no código. Se o cliente quiser editar sozinho, será preciso CMS ou banco (fora do escopo atual).
12. **Domínio final** e se existe site antigo que precise de redirecionamentos (relevante só no deploy, do time).
13. **Analytics:** não há, até decisão do time. O site hoje não define cookies (verificado).
14. O site sai **fechado para buscadores** (`robots: Disallow /`) até `SITE_INDEXAVEL=true` em produção.
