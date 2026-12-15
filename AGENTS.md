<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Convenções do projeto FATTO

- Antes de mexer em rotas ou componentes, leia `README.md` e `docs/`. Conteúdo editorial só em `src/content/` (dados tipados); páginas não têm texto de marca fixo.
- Gerenciador: npm. Antes de entregar: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`, e informe o resultado real.
- Sem push e sem deploy até o Lucas aprovar (deploy é do time). Nunca versione `.env*` (só `.env.example`).
- Projetos com `rascunho: true` são exemplos: fora do sitemap e com `noindex`.
