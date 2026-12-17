# FATTO, site institucional

Site institucional da FATTO (design e arquitetura), com três frentes: **HOME** (móveis planejados), **STUDIO** (arquitetura e interiores) e **DESIGN** (mobiliário especial).

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Vitest.

> Estado: site completo com **conteúdo de MOCKUP**: textos de exemplo, 12 projetos fictícios e ilustrações provisórias, todos marcados como mockup. Nada é conteúdo real do cliente.

## Como rodar

Requisitos: Node.js 22 ou mais novo e npm.

```bash
npm install
cp .env.example .env.local   # preencha o WhatsApp (veja Variáveis de ambiente)
npm run dev                  # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (também prerenderiza as páginas) |
| `npm start` | Serve o build (`npm run build` antes) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sem emitir arquivos |
| `npm test` | Testes (Vitest) |

O build baixa as fontes do Google Fonts, então precisa de internet.

## Estrutura

```
src/
  app/            rotas (App Router)
  components/     header, footer, cards, filtro, imagem
  content/        TODO o conteúdo editorial, em dados tipados
  lib/whatsapp.ts monta a mensagem e o link do WhatsApp (formulário)
docs/
  rotas-e-estrutura.md   mapa de rotas e decisões
  modelo-de-conteudo.md  tipos, categorias e formulário
  duvidas.md             pontos a validar com o time
```

Rotas, modelo de conteúdo, dúvidas em aberto e o protótipo visual (referências, paleta, tipografia, grade) estão em [`docs/`](docs). Veja `docs/prototipo-visual.md`.

## Como editar o conteúdo

1. Textos das frentes: `src/content/frentes.ts`
2. Etapas do processo: `src/content/processo.ts`
3. Projetos: `src/content/projetos.ts` (um objeto por projeto; coloque as fotos em `public/projetos/<slug>/` e preencha `imagens[].src`). Troque `rascunho` para `false` quando o texto e as fotos forem definitivos: só então o projeto entra no sitemap e perde o `noindex`.
4. Redes sociais do rodapé: `src/content/site.ts`, lista `redes` (vazia hoje). Cada item é `{ rede, url }`.
5. Textos de Home, Sobre e Processo: `src/content/paginas.ts`.
6. **Mockup**: as imagens provisórias são fotos de banco de imagens (Unsplash License) em `public/fotos/`, com autor e link de cada uma em `public/fotos/CREDITOS.md` (lista em `scripts/fotos-manifesto.mjs`, baixadas por `node scripts/baixar-fotos.mjs`). **Não são trabalhos da FATTO.**. Quando o conteúdo do cliente entrar, troque textos e imagens e ponha `mockup: false` em `src/content/site.ts` para tirar a faixa de aviso do topo. Apague `public/fotos/` e os dois scripts (`baixar-fotos.mjs`, `fotos-manifesto.mjs`) quando nenhum conteúdo apontar para eles. Fotos reais do cliente: coloque em `public/projetos/<slug>/` e troque `src` (sem o selo de exemplo: tire `mockup: true`).
7. Páginas legais (`/privacidade`, `/cookies`): rascunho em `src/app/privacidade/page.tsx` e `src/app/cookies/page.tsx`. Dados da empresa a preencher em `DADOS_PENDENTES` (`src/components/pagina-legal.tsx`). **Precisam de revisão jurídica antes de publicar.**

## Variáveis de ambiente

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública (metadata, sitemap, robots) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número que recebe os orçamentos, só dígitos com país e DDD (ex.: `5511999999999`). Sem ele, o formulário fica desabilitado. É lido **no build**: mudou, rebuilde |
| `SITE_INDEXAVEL` | `true` libera buscadores. Padrão fechado |

Não há chaves nem segredos nesta fase. O número de WhatsApp é público por natureza (aparece no link do formulário).

## Formulário de contato

Sem backend. O visitante preenche nome, interesse e mensagem; o site monta o texto e abre `wa.me/<número>?text=...` no WhatsApp dele. Nada é gravado em servidor, então **não há registro dos pedidos** fora do WhatsApp que recebe.

## Deploy

Fora do escopo: o time faz depois. O projeto roda como servidor Node (`npm run build` e `npm start`).
