import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Gabriel Moraes Franco",
  description: "Página não encontrada.",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={fontVariables} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="cyber-grid flex min-h-svh flex-col items-start justify-center gap-6 px-6 sm:px-[12vw]">
          <p className="font-mono text-sm text-muted">bash: cd: 404: No such file or directory</p>
          <h1 className="font-mono text-4xl font-bold uppercase sm:text-6xl">Página não encontrada</h1>
          {/* Fora do layout principal: precisa de navegação completa. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="btn btn-primary">
            cd ~
          </a>
        </main>
      </body>
    </html>
  );
}
