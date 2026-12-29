export type Lang = "pt" | "en" | "es";

/**
 * Cada idioma tem a própria URL estática. O português mora na raiz: "/" é
 * reescrito para "/pt" no next.config.ts, e "/pt" redireciona para "/".
 */
export const LANGS: Record<Lang, { label: string; name: string; path: string; html: string; og: string }> = {
  pt: { label: "PT", name: "Português", path: "/", html: "pt-BR", og: "pt_BR" },
  en: { label: "EN", name: "English", path: "/en", html: "en", og: "en_US" },
  es: { label: "ES", name: "Español", path: "/es", html: "es", og: "es_ES" },
};

export const LANG_CODES = Object.keys(LANGS) as Lang[];
