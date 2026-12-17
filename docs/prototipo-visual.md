# Protótipo visual FATTO

Protótipo clicável = o próprio projeto Next.js. Páginas principais para avaliar:

- `/` (Home)
- `/frentes/studio` (página de frente; `/frentes/home` e `/frentes/design` usam o mesmo molde)

Rodar: `npm install && npm run dev` e abrir http://localhost:3000.
Imagens são fotos de banco de imagens como exemplo (`public/fotos/`, selo "FOTO DE EXEMPLO", créditos em `public/fotos/CREDITOS.md`) e, sem `src`, blocos neutros (`ImagemProjeto`, 3 tons). Textos são exemplos marcados como mockup. Nada de logo, redes ou fotos inventados.

## Análise das referências (observações próprias, nada copiado)

| Referência | Grade e espaçamento | Tipografia | Fotos | Menu e cabeçalho | Lição para a FATTO |
|---|---|---|---|---|---|
| homedesign.com.br | Faixas largas, cabeçalho alto (~150px) em duas barras | Sans geométrica 13 a 16px, cinza, sem caixa alta | Slider de largura total, proporção ~2,5:1 | Faixa preta de utilidades (loja, busca, conta) + 9 links | Evitar: cara de loja, cabeçalho pesado, slider |
| studiodudiduarte.com | Projetos recentes em 3 colunas de quadrados com ~30px de vão | Títulos enormes em negrito, menu em fonte leve 18px | Slider em tela cheia com menu sobreposto | Logo centralizado, 5 itens curtos | Aproveitar: menu curto e nome de projeto por código. Evitar: slider e títulos pesados |
| nildojose.com | 2 colunas de cards 3:2, vão ~48px, margens laterais grandes, muito respiro | Sans leve, menu em caixa alta com espaçamento largo, títulos finos | Foto grande, poucas palavras | Menu lateral vertical, tom de luxo discreto | Mais próxima da direção: respiro, 2 colunas, texto leve |
| artefacto.com.br | Fotos grandes centralizadas (16:9) e pares 1,4:1, blocos de texto editoriais | Sans 16px cinza escuro | Vídeo/foto em tela cheia no topo | Cabeçalho transparente sobre a foto, 7 links + ícones, seletor de país | Aproveitar: foto grande e pouca palavra. Evitar: elementos de e-commerce |

## Escolhas

**Paleta** (neutra, a cor vem das fotos)

| Papel | Valor | Por quê |
|---|---|---|
| Fundo | `#f6f3ee` | Off-white quente, mais acolhedor que branco puro |
| Texto | `#1d1b18` | Quase preto quente, contraste alto sem dureza |
| Texto de apoio | `#7b756b` | Hierarquia sem usar outra cor |
| Linhas | `#d8d2c7` | Divisórias discretas |
| Blocos de foto | `#ece7df`, `#ddd5c8`, `#cfc4b3` | Três tons de pedra/argila para o lugar das fotos |

**Tipografia**
- Títulos: Newsreader (serifa) em peso leve, tamanhos grandes (até ~72px). Dá tom editorial e foge das sans pesadas das lojas.
- Texto e menu: Geist (sans). Menu e rótulos em 11px, caixa alta, espaçamento 0,2 a 0,4em.

**Grade**
- Um contêiner de 1360px, lateral de 24px (celular) e 48px (desktop).
- Seções de texto em 12 colunas (rótulo à esquerda, texto em 6 colunas).
- Projetos em 2 colunas, proporção 3:2, vão horizontal 48px, vertical ~80px.
- Três frentes em 3 colunas, proporção 4:5, numeradas 01 a 03.
- Faixa de foto de largura total em 21:9 no topo das páginas.

**O que ficou de fora de propósito:** barra de utilidades, slider, menu gigante, botão flutuante de WhatsApp (o formulário é o convite), aviso de cookies (o site não grava cookies).
