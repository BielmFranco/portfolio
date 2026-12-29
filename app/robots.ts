import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  // /_next/ fica liberado: o Google precisa do CSS e do JS para renderizar a página.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
