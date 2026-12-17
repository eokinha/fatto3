import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { etapas, frentes, getDestaques, getProjetos, isFrenteSlug, paginaHome, paginaProcesso, paginaSobre, projetos, site } from "@/content";
import { FRENTE_SLUGS } from "@/content/types";
import { linkWhatsapp, montarMensagem } from "@/lib/whatsapp";

describe("modelo de conteúdo", () => {
  it("tem uma frente para cada slug previsto", () => {
    expect(frentes.map((f) => f.slug).sort()).toEqual([...FRENTE_SLUGS].sort());
  });

  it("tem slugs de projeto únicos, frentes válidas e capa", () => {
    const slugs = projetos.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of projetos) {
      expect(isFrenteSlug(p.frente)).toBe(true);
      expect(p.imagens.length).toBeGreaterThan(0);
    }
  });

  it("tem as 8 etapas do processo em ordem", () => {
    expect(etapas.map((e) => e.ordem)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(new Set(etapas.map((e) => e.slug)).size).toBe(8);
  });

  it("filtra projetos por frente", () => {
    for (const f of frentes) {
      expect(getProjetos(f.slug).every((p) => p.frente === f.slug)).toBe(true);
    }
    expect(getProjetos()).toHaveLength(projetos.length);
  });
});

describe("formulário para WhatsApp", () => {
  const pedido = {
    nome: "  Ana ",
    interesse: "FATTO STUDIO",
    telefone: "",
    email: "ana@exemplo.com",
    mensagem: "Reforma de apartamento & cozinha",
  };

  it("monta a mensagem sem campos opcionais vazios", () => {
    const m = montarMensagem(pedido);
    expect(m).toContain("Nome: Ana");
    expect(m).toContain("E-mail: ana@exemplo.com");
    expect(m).not.toContain("Telefone");
  });

  it("gera link wa.me codificado só com dígitos do número", () => {
    const url = linkWhatsapp("+55 (11) 99999-9999", pedido);
    expect(url).toMatch(/^https:\/\/wa\.me\/5511999999999\?text=/);
    expect(url).toContain(encodeURIComponent("&"));
    expect(url).not.toContain(" ");
  });

  it("recusa número ausente ou inválido", () => {
    expect(linkWhatsapp(undefined, pedido)).toBeNull();
    expect(linkWhatsapp("123", pedido)).toBeNull();
  });

  it("limita o tamanho da mensagem", () => {
    const m = montarMensagem({ ...pedido, mensagem: "x".repeat(5000) });
    expect(m.length).toBeLessThan(1200);
  });
});

describe("links legais", () => {
  it("expõe privacidade e cookies para o rodapé", async () => {
    const { legal } = await import("@/content");
    expect(legal.map((l) => l.href)).toEqual(["/privacidade", "/cookies"]);
  });
});

describe("redes sociais", () => {
  it("começa vazia e, quando preenchida, só aceita links https", async () => {
    const { site } = await import("@/content");
    for (const r of site.redes) {
      expect(r.rede.length).toBeGreaterThan(0);
      expect(r.url).toMatch(/^https:\/\//);
    }
  });
});

describe("mensagem do WhatsApp", () => {
  it("inclui nome, interesse e texto do pedido", () => {
    const m = montarMensagem({ nome: "Ana", interesse: "FATTO Home", telefone: "", email: "", mensagem: "Cozinha nova" });
    expect(m).toContain("Ana");
    expect(m).toContain("FATTO Home");
    expect(m).toContain("Cozinha nova");
  });
});

describe("conteúdo provisório do site", () => {
  const imagens = [
    ...frentes.map((f) => f.imagem),
    ...projetos.flatMap((p) => p.imagens),
    paginaHome.imagem,
    paginaSobre.imagem,
    paginaProcesso.imagem,
  ];

  it("usa o nome de marca Fatto3 (com o 3) no site, nas frentes e nos textos", () => {
    expect(site.nome).toBe("Fatto3");
    for (const f of frentes) expect(f.nome).toMatch(/^Fatto3 /);
    const textos = JSON.stringify([site, frentes, projetos, paginaHome, paginaSobre, paginaProcesso]);
    expect(textos).not.toMatch(/FATTO(?!3)/);
  });

  it("não mostra texto de mockup, exemplo ou rascunho de conteúdo nos dados do site", () => {
    // O marcador interno `mockup` (registro de foto de banco de imagens) não é texto visível.
    const visivel = JSON.stringify([site, frentes, projetos, etapas, paginaHome, paginaSobre, paginaProcesso], (k, v) => (k === "mockup" ? undefined : v));
    expect(visivel).not.toMatch(/mockup|exemplo|fictíci|provisóri|banco de imagens|aqui entrar|a definir|a ser trocad|lorem/i);
  });

  it("não tem selo nem aviso de mockup nos componentes e páginas", () => {
    const pastas = ["src/app", "src/components"];
    const arquivos = (dir: string): string[] =>
      readdirSync(join(process.cwd(), dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? arquivos(join(dir, e.name)) : e.name.endsWith(".tsx") ? [join(dir, e.name)] : [],
      );
    for (const f of pastas.flatMap(arquivos)) {
      const texto = readFileSync(join(process.cwd(), f), "utf8");
      expect(texto, f).not.toMatch(/mockup|de exemplo|fictíci/i);
    }
  });

  it("tem imagens que existem em public/ e estão registradas como foto de banco de imagens", () => {
    for (const img of imagens) {
      expect(img.mockup, img.alt).toBe(true);
      expect(img.src, img.alt).toBeTruthy();
      expect(existsSync(join(process.cwd(), "public", img.src as string)), img.src).toBe(true);
      expect(img.alt.length).toBeGreaterThan(10);
    }
  });

  it("usa só fotos de public/fotos/ e cada uma tem crédito (autor e link) em CREDITOS.md", () => {
    const creditos = readFileSync(join(process.cwd(), "public", "fotos", "CREDITOS.md"), "utf8");
    expect(creditos).toMatch(/unsplash/i);
    expect(creditos).toMatch(/não são/i);
    for (const img of imagens) {
      expect(img.src, img.alt).toMatch(/^\/fotos\/[\w-]+\.jpg$/);
      const arquivo = (img.src as string).replace("/fotos/", "");
      const linha = creditos.split("\n").find((l) => l.includes(arquivo));
      expect(linha, `sem crédito para ${arquivo}`).toBeTruthy();
      expect(linha, arquivo).toMatch(/https:\/\/unsplash\.com\/photos\//);
    }
  });

  it("não deixa arquivo de public/fotos/ sem uso nem sem crédito", () => {
    const usados = new Set(imagens.map((i) => (i.src as string).replace("/fotos/", "")));
    const jpgs = readdirSync(join(process.cwd(), "public", "fotos")).filter((f) => f.endsWith(".jpg"));
    for (const f of jpgs) expect(usados.has(f), `sem uso: ${f}`).toBe(true);
  });

  it("tem projetos nas três frentes, todos rascunho, com 3 imagens", () => {
    for (const f of frentes) expect(getProjetos(f.slug).length).toBeGreaterThanOrEqual(3);
    for (const p of projetos) {
      expect(p.rascunho).toBe(true);
      expect(p.imagens).toHaveLength(3);
    }
    expect(getDestaques().length).toBeGreaterThanOrEqual(3);
  });

  it("não traz dados que parecem reais da empresa (e-mail, telefone, CNPJ)", () => {
    const textos = JSON.stringify([frentes, projetos, etapas, paginaHome, paginaSobre, paginaProcesso]);
    expect(textos).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
    expect(textos).not.toMatch(/\(?\d{2}\)?\s?9?\d{4}-?\d{4}/);
    expect(textos).not.toMatch(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/);
    expect(textos).not.toMatch(/lorem ipsum/i);
  });

});
