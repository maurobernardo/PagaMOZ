import type { MetadataRoute } from "next";

/** Demonstração: os motores de busca não indexam (SITE_INDEX=1 abre quando houver domínio próprio). */
export default function robots(): MetadataRoute.Robots {
  return process.env.SITE_INDEX === "1"
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/portal", "/backoffice", "/conta"] } }
    : { rules: { userAgent: "*", disallow: "/" } };
}
