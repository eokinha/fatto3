# Modelo de conteúdo (proposta)

Tipos completos em `src/content/types.ts`. Regra: o conteúdo vive como dado tipado em `src/content/`; as páginas só leem dele. Todo texto e imagem atuais são de MOCKUP (textos de exemplo em `src/content/`, fotos de banco de imagens em `public/fotos/`, créditos em `public/fotos/CREDITOS.md`), a trocar pelo conteúdo do cliente.

## Categorias (decidido: as três frentes)

**Categoria = frente.** Valores fixos: `home`, `studio`, `design` (tipo `FrenteSlug`). Cada projeto pertence a **exatamente uma** frente. Sem subcategorias.

## Entidades

| Entidade | Campos principais | Observação |
|---|---|---|
| `Frente` | slug, nome, resumo, descricao[], servicos[] | 3 registros fixos |
| `Projeto` | slug, titulo, frente, ano?, local?, resumo, descricao[], materiais[], ficha[], imagens[], destaque, tags[], rascunho | `rascunho: true` = fora do sitemap e com `noindex` |
| `Imagem` | src?, alt, largura?, altura?, legenda? | Sem `src` mostra bloco neutro. A primeira imagem do projeto é a capa |
| `EtapaProcesso` | ordem, slug, titulo, descricao | 8 registros, na ordem do briefing |
| `Site` | nome, descricao, url, contato{whatsapp, email?, telefone?, endereco?}, redes[] | Campo vazio não aparece |

## Busca

Fora do escopo por decisão do time ("depois, sem data"). Nada de código de busca foi mantido. O modelo atual já carrega o que uma busca futura precisaria (título, resumo, descrição, materiais, tags de cada projeto), então adicioná-la depois não exige mudar os tipos.

## Formulário de contato

`src/lib/whatsapp.ts`: `montarMensagem()` e `linkWhatsapp()` (cobertos por testes). A mensagem leva nome, interesse (uma das frentes ou "Ainda não sei"), telefone e e-mail opcionais, e o texto livre (até 1000 caracteres).

## O que o cliente precisa fornecer por projeto

Título, frente, ano, local, resumo (1 frase), texto, materiais, ficha (pares rótulo e valor), fotos com texto alternativo (descrição curta da imagem, para acessibilidade) e se vai para o destaque da Home.
