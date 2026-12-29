import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/portfolio";
import { LANGS, LANG_CODES } from "@/lib/i18n";

const url = (path: string) => new URL(path, SITE_URL).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANG_CODES.map((code) => [LANGS[code].html, url(LANGS[code].path)]));

  return LANG_CODES.map((code) => ({
    url: url(LANGS[code].path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: code === "pt" ? 1 : 0.8,
    alternates: { languages },
  }));
}
