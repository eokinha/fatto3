import type { MetadataRoute } from "next";
import { site } from "@/content";

export default function robots(): MetadataRoute.Robots {
  // Enquanto o site não for aprovado, defina SITE_INDEXAVEL=true somente no ambiente de produção.
  const indexavel = process.env.SITE_INDEXAVEL === "true";
  return indexavel
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
