// Gera as imagens de MOCKUP (ilustrações neutras em SVG) em public/mockup/.
// Uso: node scripts/gerar-mockups.mjs
// Nada aqui é foto ou trabalho real da FATTO: são desenhos esquemáticos provisórios.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SAIDA = join(import.meta.dirname, "..", "public", "mockup");
mkdirSync(SAIDA, { recursive: true });

const W = 1600;
const H = 1000;
const TINTA = "#1d1b18";

function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const inteiro = (r, min, max) => Math.floor(r() * (max - min + 1)) + min;
const f = (n) => Math.round(n * 10) / 10;

const rect = (x, y, w, h, o = {}) =>
  `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? TINTA}" stroke-width="${o.sw ?? 3}" ${o.op ? `opacity="${o.op}"` : ""}/>`;
const linha = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${o.stroke ?? TINTA}" stroke-width="${o.sw ?? 3}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.op ? `opacity="${o.op}"` : ""} stroke-linecap="round"/>`;
const caminho = (d, o = {}) =>
  `<path d="${d}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? TINTA}" stroke-width="${o.sw ?? 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
const elipse = (cx, cy, rx, ry, o = {}) =>
  `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${o.fill ?? "none"}" stroke="${o.stroke ?? "none"}" stroke-width="${o.sw ?? 3}" ${o.op ? `opacity="${o.op}"` : ""}/>`;

const FUNDOS = {
  home: ["#ece5d9", "#e4dccd", "#eae3d6"],
  studio: ["#e6e5df", "#dedcd3", "#e9e7e0"],
  design: ["#ebe2d6", "#e2d8c9", "#e8dfd2"],
};

// Móveis planejados: elevação de cozinha/armário (tudo dentro de x 420..1180, y 220..780).
function desenhoHome(r) {
  const x0 = 420;
  const larg = 760;
  let s = "";
  // piso e parede
  s += linha(300, 780, 1300, 780, { op: 0.5 });
  // módulos baixos
  const n = inteiro(r, 3, 5);
  const pesos = Array.from({ length: n }, () => 0.7 + r() * 0.8);
  const soma = pesos.reduce((a, b) => a + b, 0);
  let x = x0;
  const yBase = 560;
  const hBase = 190;
  s += rect(x0, yBase - 18, larg, 18, { fill: "#cfc4b3" }); // tampo
  pesos.forEach((p, i) => {
    const w = (p / soma) * larg;
    s += rect(x, yBase, w, hBase, { fill: i % 2 ? "#f3eee5" : "#e6dccb" });
    if (r() > 0.45) {
      s += linha(x + 14, yBase + 14, x + w - 14, yBase + 14, { sw: 2, op: 0.5 }); // gaveta
      s += linha(x + w / 2 - 26, yBase + 40, x + w / 2 + 26, yBase + 40);
    } else {
      s += linha(x + w - 22, yBase + 34, x + w - 22, yBase + 84); // puxador vertical
    }
    x += w;
  });
  s += rect(x0, yBase + hBase, larg, 20, { fill: "#2b2824", op: 0.85 }); // rodapé
  // módulos altos
  const m = inteiro(r, 2, 4);
  const wAlto = larg / m;
  for (let i = 0; i < m; i++) {
    const aberto = r() > 0.6;
    s += rect(x0 + i * wAlto, 250, wAlto, 190, { fill: aberto ? "none" : "#f3eee5" });
    if (aberto) {
      s += linha(x0 + i * wAlto, 345, x0 + (i + 1) * wAlto, 345, { sw: 2 });
      s += rect(x0 + i * wAlto + 24, 290, wAlto * 0.3, 55, { sw: 2, fill: "#e6dccb" });
    } else {
      s += linha(x0 + i * wAlto + wAlto - 20, 405, x0 + i * wAlto + wAlto - 20, 430);
    }
  }
  // detalhe: pendente ou nicho
  if (r() > 0.5) {
    const px = x0 + 80 + r() * (larg - 160);
    s += linha(px, 170, px, 235, { sw: 2 });
    s += caminho(`M ${f(px - 34)} 270 Q ${f(px)} 220 ${f(px + 34)} 270 Z`, { fill: "#cfc4b3" });
  }
  return s;
}

// Arquitetura: planta baixa esquemática (dentro de x 440..1160, y 240..760).
function desenhoStudio(r) {
  const x0 = 440;
  const y0 = 240;
  const w = 720;
  const h = 520;
  let s = rect(x0, y0, w, h, { sw: 8, fill: "#f4f1ea" });
  // divisórias
  const cx = x0 + inteiro(r, 220, 400);
  const cy = y0 + inteiro(r, 170, 340);
  s += linha(cx, y0, cx, y0 + h * 0.42, { sw: 6 });
  s += linha(cx, y0 + h * 0.58, cx, y0 + h, { sw: 6 });
  s += linha(cx, cy, x0 + w, cy, { sw: 6 });
  // porta (arco)
  s += linha(cx, y0 + h * 0.42, cx, y0 + h * 0.58, { sw: 2, stroke: "#f4f1ea" });
  s += caminho(`M ${f(cx)} ${f(y0 + h * 0.42)} A ${f(h * 0.16)} ${f(h * 0.16)} 0 0 1 ${f(cx + h * 0.16)} ${f(y0 + h * 0.58)}`, { sw: 2 });
  s += linha(cx, y0 + h * 0.42, cx + h * 0.16, y0 + h * 0.58, { sw: 2, op: 0.5 });
  // janelas
  s += linha(x0 + 90, y0, x0 + 90 + 150, y0, { sw: 12, stroke: "#8c8577" });
  s += linha(x0 + w, y0 + 60, x0 + w, y0 + 190, { sw: 12, stroke: "#8c8577" });
  // mobiliário simbólico
  s += rect(x0 + 40, y0 + h - 150, 150, 90, { sw: 2, fill: "#e6dccb" });
  s += rect(cx + 40, cy + 40, 110, 110, { sw: 2, fill: "#e6dccb" });
  s += elipse(x0 + 110, y0 + 150, 48, 48, { stroke: TINTA, sw: 2 });
  // cotas
  s += linha(x0, y0 - 36, x0 + w, y0 - 36, { sw: 2, op: 0.6 });
  s += linha(x0, y0 - 46, x0, y0 - 26, { sw: 2, op: 0.6 });
  s += linha(x0 + w, y0 - 46, x0 + w, y0 - 26, { sw: 2, op: 0.6 });
  return s;
}

// Design de mobiliário: cadeira, mesa, estante, aparador ou luminária (centro 800, 520).
function desenhoDesign(r) {
  const tipo = inteiro(r, 0, 4);
  let s = "";
  s += elipse(800, 770, 280, 22, { fill: TINTA, op: 0.08 }); // sombra
  s += linha(330, 770, 1270, 770, { op: 0.4 });
  if (tipo === 0) {
    // poltrona
    s += rect(560, 520, 480, 150, { fill: "#cfc4b3", sw: 4 });
    s += caminho("M 580 520 L 590 340 Q 800 300 1010 340 L 1020 520", { fill: "#ddd5c8", sw: 4 });
    s += rect(520, 450, 70, 220, { fill: "#cfc4b3", sw: 4 });
    s += rect(1010, 450, 70, 220, { fill: "#cfc4b3", sw: 4 });
    s += linha(590, 670, 570, 770);
    s += linha(1010, 670, 1030, 770);
  } else if (tipo === 1) {
    // mesa
    s += rect(430, 470, 740, 36, { fill: "#cfc4b3", sw: 4 });
    s += linha(500, 506, 470, 770, { sw: 5 });
    s += linha(1100, 506, 1130, 770, { sw: 5 });
    s += linha(540, 580, 1060, 580, { sw: 3, op: 0.5 });
  } else if (tipo === 2) {
    // estante escultural
    s += rect(560, 240, 480, 530, { fill: "#f3eee5", sw: 5 });
    for (let i = 1; i < 4; i++) s += linha(560, 240 + i * 132, 1040, 240 + i * 132, { sw: 4 });
    s += linha(800, 240, 800, 372, { sw: 4 });
    s += linha(680, 504, 680, 636, { sw: 4 });
    s += linha(920, 372, 920, 504, { sw: 4 });
    s += elipse(700, 330, 36, 36, { fill: "#cfc4b3", stroke: TINTA, sw: 3 });
    s += rect(850, 440, 90, 60, { fill: "#e6dccb", sw: 3 });
  } else if (tipo === 3) {
    // aparador suspenso
    s += rect(430, 430, 740, 150, { fill: "#e6dccb", sw: 4 });
    s += linha(615, 430, 615, 580, { sw: 3 });
    s += linha(800, 430, 800, 580, { sw: 3 });
    s += linha(985, 430, 985, 580, { sw: 3 });
    s += linha(590, 505, 590, 540);
    s += linha(1010, 505, 1010, 540);
    s += linha(300, 230, 1300, 230, { op: 0.35 });
  } else {
    // luminária de piso
    s += elipse(800, 740, 150, 22, { fill: "#cfc4b3", stroke: TINTA, sw: 4 });
    s += linha(800, 720, 800, 330, { sw: 5 });
    s += caminho("M 800 330 Q 800 240 930 250", { sw: 5 });
    s += caminho("M 880 250 L 990 250 L 960 330 L 910 330 Z", { fill: "#ddd5c8", sw: 4 });
  }
  return s;
}

const DESENHOS = { home: desenhoHome, studio: desenhoStudio, design: desenhoDesign };

function svg(frente, seed, rotulo) {
  const r = prng(seed * 7919 + frente.length);
  const fundo = FUNDOS[frente][seed % 3];
  const corpo = DESENHOS[frente](r);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${rotulo}">
<title>${rotulo}</title>
<rect width="${W}" height="${H}" fill="${fundo}"/>
<g>${corpo}</g>
<text x="${W / 2}" y="${H - 190}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" letter-spacing="6" fill="${TINTA}" opacity="0.55">MOCKUP · IMAGEM ILUSTRATIVA</text>
</svg>
`;
}

function grava(nome, frente, seed, rotulo) {
  writeFileSync(join(SAIDA, `${nome}.svg`), svg(frente, seed, rotulo));
}

// Projetos: 3 imagens cada (capa + 2). Os slugs precisam bater com src/content/projetos.ts.
const PROJETOS = {
  home: ["cozinha-integrada", "closet-do-casal", "home-office-sob-medida", "living-com-painel"],
  studio: ["apartamento-reforma", "casa-de-campo-conceito", "escritorio-corporativo", "loja-conceito"],
  design: ["mesa-de-jantar", "poltrona-modular", "estante-escultural", "aparador-suspenso"],
};

let seed = 11;
for (const [frente, nomes] of Object.entries(PROJETOS)) {
  for (const nome of nomes) {
    for (let i = 1; i <= 3; i++) {
      grava(`${frente}-${nome}-${i}`, frente, seed++, `Mockup: ilustração esquemática, ${nome.replaceAll("-", " ")}, vista ${i}`);
    }
  }
}

// Páginas
grava("frente-home", "home", 101, "Mockup: ilustração esquemática de móveis planejados");
grava("frente-studio", "studio", 102, "Mockup: ilustração esquemática de planta de arquitetura");
grava("frente-design", "design", 103, "Mockup: ilustração esquemática de mobiliário");
grava("abertura", "home", 104, "Mockup: ilustração esquemática de abertura da home");
grava("sobre", "studio", 105, "Mockup: ilustração esquemática da página sobre");
grava("processo", "design", 106, "Mockup: ilustração esquemática da página processo");

console.log("Mockups gerados em", SAIDA);
