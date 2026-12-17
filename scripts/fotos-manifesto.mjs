/**
 * Manifesto das fotos de exemplo do site (Unsplash, licença Unsplash).
 *
 * Fonte única para: download (`scripts/baixar-fotos.mjs`) e créditos
 * (`public/fotos/CREDITOS.md`, gerado pelo mesmo script).
 *
 * IMPORTANTE: são imagens de EXEMPLO, não são projetos da FATTO. Troque por
 * fotos reais assim que o cliente enviar o material.
 *
 * Campos: arquivo (em public/fotos), foto (id da imagem no Unsplash),
 * pagina (id curto da página da foto), autor, usuario (@ no Unsplash),
 * tipo ("foto" ou "render 3D").
 */
export const FOTOS = [
  // HOME: cozinha integrada
  { arquivo: "home-cozinha-integrada-1.jpg", foto: "photo-1617228069096-4638a7ffc906", pagina: "VgyN_CWXQVM", autor: "Cat Han", usuario: "figmentprints", tipo: "foto" },
  { arquivo: "home-cozinha-integrada-2.jpg", foto: "photo-1771888703722-ee7ad9143a67", pagina: "Jl5BfxX089Q", autor: "GoodLifeConstruction", usuario: "goodlifeconstruction", tipo: "foto" },
  { arquivo: "home-cozinha-integrada-3.jpg", foto: "photo-1602028915047-37269d1a73f7", pagina: "RwXneIyqxAw", autor: "Lotus Design N Print", usuario: "lotusdnp", tipo: "foto" },
  // HOME: closet do casal
  { arquivo: "home-closet-do-casal-1.jpg", foto: "photo-1672137233327-37b0c1049e77", pagina: "SseNV6Ycb1c", autor: "Billy Jo Catbagan", usuario: "billy_sixteenstudio", tipo: "foto" },
  { arquivo: "home-closet-do-casal-2.jpg", foto: "photo-1792270219156-9327e8175161", pagina: "_AlyjQRrH4E", autor: "DP Singh Bhullar", usuario: "the_bhullar", tipo: "foto" },
  { arquivo: "home-closet-do-casal-3.jpg", foto: "photo-1792541619725-995ed75be101", pagina: "HV0i0yAILGM", autor: "Shoham Avisrur", usuario: "shoham_avisrur", tipo: "render 3D" },
  // HOME: home office
  { arquivo: "home-home-office-sob-medida-1.jpg", foto: "photo-1772475385529-92037713a057", pagina: "rHGfFRgu5zE", autor: "Caroline Badran", usuario: "___atmos", tipo: "foto" },
  { arquivo: "home-home-office-sob-medida-2.jpg", foto: "photo-1697807665472-908cfe732b8e", pagina: "wDFwfdH6aEA", autor: "Clay Banks", usuario: "claybanks", tipo: "foto" },
  { arquivo: "home-home-office-sob-medida-3.jpg", foto: "photo-1596022326953-84f20bfebb77", pagina: "zIltX6n3m7w", autor: "Sven Brandsma", usuario: "seffen99", tipo: "foto" },
  // HOME: living com painel
  { arquivo: "home-living-com-painel-1.jpg", foto: "photo-1680965585463-386646047473", pagina: "nR0Q_jcUKrY", autor: "Clay Banks", usuario: "claybanks", tipo: "foto" },
  { arquivo: "home-living-com-painel-2.jpg", foto: "photo-1680971615878-18ce5b08c790", pagina: "Flj2cFUgIuw", autor: "Clay Banks", usuario: "claybanks", tipo: "foto" },
  { arquivo: "home-living-com-painel-3.jpg", foto: "photo-1724582586529-62622e50c0b3", pagina: "vIbxvHj9m9g", autor: "Prydumano Design", usuario: "prydumanodesign", tipo: "foto" },
  // STUDIO: apartamento (reforma)
  { arquivo: "studio-apartamento-reforma-1.jpg", foto: "photo-1737233459465-8eaf6c7d8856", pagina: "z-76AW2WfEk", autor: "Prydumano Design", usuario: "prydumanodesign", tipo: "foto" },
  { arquivo: "studio-apartamento-reforma-2.jpg", foto: "photo-1697947656193-a87d460b5fb5", pagina: "9if4MIUhYl8", autor: "Le Quan", usuario: "mrkheu", tipo: "foto" },
  { arquivo: "studio-apartamento-reforma-3.jpg", foto: "photo-1757344454333-cc666252e596", pagina: "u-RIsXlI8Q8", autor: "POOJAN THANEKAR", usuario: "poojanclicks", tipo: "foto" },
  // STUDIO: casa de campo
  { arquivo: "studio-casa-de-campo-conceito-1.jpg", foto: "photo-1714400766435-2770c440cf88", pagina: "jlhQOUPogAQ", autor: "Maria Krasnova", usuario: "salty_morning", tipo: "foto" },
  { arquivo: "studio-casa-de-campo-conceito-2.jpg", foto: "photo-1714400766512-b0628cbc7c45", pagina: "z7bspGdJKS8", autor: "Maria Krasnova", usuario: "salty_morning", tipo: "foto" },
  { arquivo: "studio-casa-de-campo-conceito-3.jpg", foto: "photo-1642965199462-d0ffa25ea134", pagina: "g_6zBGPST_4", autor: "Clay Banks", usuario: "claybanks", tipo: "foto" },
  // STUDIO: escritório corporativo
  { arquivo: "studio-escritorio-corporativo-1.jpg", foto: "photo-1783581040348-2bfff0b1559d", pagina: "N8rYLfAjI2Q", autor: "Maverick Frame", usuario: "maverickframe", tipo: "foto" },
  { arquivo: "studio-escritorio-corporativo-2.jpg", foto: "photo-1758448500688-3ababa93fd67", pagina: "pt0nGH-NvoA", autor: "Aalo Lens", usuario: "aalolens", tipo: "foto" },
  { arquivo: "studio-escritorio-corporativo-3.jpg", foto: "photo-1771678040857-51d00a11be7a", pagina: "0-ypHJxt1-w", autor: "Declan Sun", usuario: "declansun", tipo: "foto" },
  // STUDIO: loja conceito
  { arquivo: "studio-loja-conceito-1.jpg", foto: "photo-1441986300917-64674bd600d8", pagina: "P3pI6xzovu0", autor: "Clark Street Mercantile", usuario: "mercantile", tipo: "foto" },
  { arquivo: "studio-loja-conceito-2.jpg", foto: "photo-1771033834141-023d630b3965", pagina: "lkDZJL5psKU", autor: "Zooey Li", usuario: "zooeyli", tipo: "foto" },
  { arquivo: "studio-loja-conceito-3.jpg", foto: "photo-1777136977034-71cbc026c9b1", pagina: "hljsm19I4Ps", autor: "Tim Ziegelbaum", usuario: "absun", tipo: "foto" },
  // DESIGN: mesa de jantar
  { arquivo: "design-mesa-de-jantar-1.jpg", foto: "photo-1758977403865-f79e156415b3", pagina: "T_CYjDSfvkY", autor: "Costa Live", usuario: "vendedorescostalive", tipo: "foto" },
  { arquivo: "design-mesa-de-jantar-2.jpg", foto: "photo-1758977404039-6e834be8eca8", pagina: "h_BP6DlGOvo", autor: "Costa Live", usuario: "vendedorescostalive", tipo: "foto" },
  { arquivo: "design-mesa-de-jantar-3.jpg", foto: "photo-1749476101600-90b2eb7efa89", pagina: "EbhP_1yWIgk", autor: "Jubéo Hernandez", usuario: "youbeyo", tipo: "foto" },
  // DESIGN: poltrona
  { arquivo: "design-poltrona-modular-1.jpg", foto: "photo-1771520711516-4b677ab05542", pagina: "dJgFoSzEf6s", autor: "Eugenia Pan'kiv", usuario: "eugenivy_now", tipo: "foto" },
  { arquivo: "design-poltrona-modular-2.jpg", foto: "photo-1762803841091-c5327f7aed37", pagina: "iWRuo2W9Hm0", autor: "Caroline Badran", usuario: "___atmos", tipo: "foto" },
  { arquivo: "design-poltrona-modular-3.jpg", foto: "photo-1759722667456-71e7bfd118b2", pagina: "bdRQqJWoAug", autor: "Costa Live", usuario: "vendedorescostalive", tipo: "foto" },
  // DESIGN: estante
  { arquivo: "design-estante-escultural-1.jpg", foto: "photo-1761971975684-9b900192df96", pagina: "ZFHZtjol8y0", autor: "eran design", usuario: "erandesign", tipo: "foto" },
  { arquivo: "design-estante-escultural-2.jpg", foto: "photo-1781032392300-ed3bdf78ef4c", pagina: "gNB_zp_NdDE", autor: "Josh Davies", usuario: "mestra", tipo: "foto" },
  { arquivo: "design-estante-escultural-3.jpg", foto: "photo-1785502664531-269159119897", pagina: "Nz0sRnODQkA", autor: "Doon _MUC", usuario: "doon_muc", tipo: "foto" },
  // DESIGN: aparador
  { arquivo: "design-aparador-suspenso-1.jpg", foto: "photo-1767963758785-b9def36c13e3", pagina: "UrQeWGobTnI", autor: "Imani Bahati", usuario: "imani_bht", tipo: "foto" },
  { arquivo: "design-aparador-suspenso-2.jpg", foto: "photo-1788506663473-394c2bec66a8", pagina: "B1ccByj7DgI", autor: "Barney Goodman", usuario: "bgoodpic", tipo: "foto" },
  { arquivo: "design-aparador-suspenso-3.jpg", foto: "photo-1624304314520-8acb626f91f9", pagina: "5CnQ4cPCQps", autor: "Ember Navarro", usuario: "ember_n", tipo: "foto" },
  // Aberturas das frentes, Home, Sobre e Processo
  { arquivo: "frente-home.jpg", foto: "photo-1714860534425-7ce04e013dec", pagina: "eTmXAuuCsL8", autor: "iris lavoie", usuario: "irislavoie91", tipo: "foto" },
  { arquivo: "frente-studio.jpg", foto: "photo-1757924461488-ef9ad0670978", pagina: "LqGf5UvHCZ8", autor: "Aalo Lens", usuario: "aalolens", tipo: "foto" },
  { arquivo: "frente-design.jpg", foto: "photo-1767552273167-8fb92d687d40", pagina: "mOykyQg5uKA", autor: "George Pagan III", usuario: "gpthree", tipo: "foto" },
  { arquivo: "abertura.jpg", foto: "photo-1724582586458-a51791349977", pagina: "6ybDmGNE2Yg", autor: "Prydumano Design", usuario: "prydumanodesign", tipo: "foto" },
  { arquivo: "sobre.jpg", foto: "photo-1683115098516-9b8d5c643b5b", pagina: "42eUGq_IOow", autor: "Ryno Marais", usuario: "ryno_marais", tipo: "foto" },
  { arquivo: "processo.jpg", foto: "photo-1503387837-b154d5074bd2", pagina: "-FPFq_trr2Y", autor: "Daniel McCullough", usuario: "d_mccullough", tipo: "foto" },
];
