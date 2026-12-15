# Rotas e estrutura (proposta, fase 1)

Base: planejamento em `/data/OpenBot/Shared/fatto/planejamento-site-fatto.md`.

## Mapa de rotas

| Rota | Arquivo | Conteúdo | Geração |
|---|---|---|---|
| `/` | `app/page.tsx` | Posicionamento, as 3 frentes, projetos em destaque, chamada para orçamento | Estática |
| `/frentes/home` `/frentes/studio` `/frentes/design` | `app/frentes/[frente]/page.tsx` | Página de cada frente + seus projetos | Estática (3 slugs) |
| `/portfolio` | `app/portfolio/page.tsx` | Todos os projetos + filtro por frente | Estática |
| `/portfolio/home` `/studio` `/design` | `app/portfolio/[frente]/page.tsx` | Portfólio filtrado por frente | Estática (3 slugs) |
| `/projetos/[slug]` | `app/projetos/[slug]/page.tsx` | Galeria, materiais, ficha do projeto | Estática (1 por projeto) |
| `/processo` | `app/processo/page.tsx` | As 8 etapas | Estática |
| `/sobre` | `app/sobre/page.tsx` | Marca, posicionamento, diferenciais | Estática |
| `/contato` | `app/contato/page.tsx` | Formulário que abre o WhatsApp + canais | Estática (o formulário roda no navegador) |
| `/privacidade`, `/cookies` | `app/privacidade/page.tsx`, `app/cookies/page.tsx` | **RASCUNHO para revisão jurídica**, linkadas no rodapé, com `noindex` | Estática |
| `/busca` | não criada | Pesquisa | **Depois, sem data** (decisão do time) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | SEO básico | Estática |

Slug inválido em frente ou projeto devolve 404 (verificado em build de produção).

## Decisões e por quê

- **Filtro por frente = rota, não query string.** `/portfolio/studio` em vez de `/portfolio?frente=studio`. Cada filtro tem URL própria, compartilhável, indexável e prerenderizada, sem JavaScript no navegador e sem depender de dados dinâmicos.
- **Frentes em `/frentes/...`** e não em `/home`, para a URL da frente HOME não se confundir com a página inicial.
- **Projeto em `/projetos/[slug]`** e não dentro de `/portfolio`, para o segmento `[frente]` do portfólio não colidir com o slug de projeto.
- **Conteúdo em arquivos TypeScript** (`src/content/`), sem banco nem CMS. Menos peças, build estático, versionado no Git. Se o cliente quiser editar sozinho depois, troca-se só `src/content/index.ts` (ver dúvidas).
- **Formulário sem backend:** o navegador monta o link `wa.me` e abre o WhatsApp. Sem servidor, e-mail ou banco para manter.
- **Cache Components** (padrão do Next 16 deste projeto) ligado pela base gerada. Como o conteúdo é local e não há dados dinâmicos, tudo é prerenderizado.
- **Menu mobile sem JavaScript** (`<details>`), foco em simplicidade e acessibilidade.

## Estrutura de pastas

```
src/app/
  layout.tsx, globals.css, not-found.tsx, sitemap.ts, robots.ts
  page.tsx
  frentes/[frente]/page.tsx
  portfolio/page.tsx, portfolio/[frente]/page.tsx
  projetos/[slug]/page.tsx
  processo/ sobre/ contato/
src/components/   header, footer, filtro-frentes, grade-projetos, projeto-card, imagem-projeto, titulo-secao, form-whatsapp
src/content/      types, frentes, projetos, processo, site, index (getters)
src/lib/whatsapp.ts  mensagem e link do WhatsApp
```

## Visual (proposta inicial, ainda sem protótipo)

Minimalista e editorial: fundo off-white `#f6f3ee`, texto `#1d1b18`, cinza quente para apoio, linhas finas, muito respiro. Títulos em serifa (Newsreader), texto em Geist. Fotos entram sem moldura. Sem ícones literais e sem linguagem promocional. Fontes e paleta são **placeholders** até o protótipo visual (fase 1 do planejamento).

## Notas de implementação (fases 3 e 4)

- `partialPrefetching` foi desligado em `next.config.ts`: com ele ligado, slug inexistente (`/frentes/xyz`) respondia 200 com a página de "não encontrada"; agora responde 404 de verdade.
- O convite final "Pedir orçamento" é o componente `CtaOrcamento`, reaproveitado na Home, Processo e Sobre.
- Redes sociais: lista vazia em `src/content/site.ts` (`redes`). Quando preenchida (apenas links https), aparecem no rodapé e na página de contato, sem mudar código.
