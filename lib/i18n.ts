import type { Content, SectionId } from "@/data/content/types";
import { en } from "@/data/content/en";
import { es } from "@/data/content/es";
import { pt } from "@/data/content/pt";
import { LANGS, type Lang } from "@/lib/i18n-config";

export { LANGS, LANG_CODES, type Lang } from "@/lib/i18n-config";

const CONTENT: Record<Lang, Content> = { pt, en, es };

export const isLang = (value: string): value is Lang => Object.hasOwn(LANGS, value);
export const getContent = (lang: Lang): Content => CONTENT[lang];

/** Ordem das seções na página; também define a numeração [01], [02]... */
export const SECTIONS: SectionId[] = [
  "about",
  "experience",
  "projects",
  "skills",
  "certifications",
  "journey",
  "contact",
];

export const sectionNumber = (id: SectionId) => String(SECTIONS.indexOf(id) + 1).padStart(2, "0");
