import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, person } from "@/data/portfolio";
import { fontVariables } from "@/lib/fonts";
import { LANGS, LANG_CODES, getContent, isLang } from "@/lib/i18n";
import { themeScript } from "@/lib/theme";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANG_CODES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#050807",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { title, description } = getContent(lang).meta;
  const url = LANGS[lang].path;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: person.name, url: person.github }],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LANG_CODES.map((code) => [LANGS[code].html, LANGS[code].path])),
        "x-default": "/",
      },
    },
    openGraph: { title, description, url, siteName: person.name, type: "profile", locale: LANGS[lang].og },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    // O script de tema muda data-theme antes da hidratação.
    <html lang={LANGS[lang].html} className={fontVariables} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
