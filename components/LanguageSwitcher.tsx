import { LANGS, LANG_CODES, type Lang } from "@/lib/i18n-config";

/** Links comuns: cada idioma é uma página estática com URL própria. */
export default function LanguageSwitcher({ lang, label }: { lang: Lang; label: string }) {
  return (
    <nav aria-label={label} className="flex border border-line font-mono text-xs">
      {LANG_CODES.map((code) => (
        <a
          key={code}
          href={LANGS[code].path}
          hrefLang={LANGS[code].html}
          lang={LANGS[code].html}
          aria-label={`${LANGS[code].label}, ${LANGS[code].name}`}
          aria-current={code === lang ? "page" : undefined}
          className="flex h-9 min-w-9 items-center justify-center px-2 text-muted transition-colors hover:text-accent aria-[current]:bg-accent-soft aria-[current]:text-accent"
        >
          {LANGS[code].label}
        </a>
      ))}
    </nav>
  );
}
