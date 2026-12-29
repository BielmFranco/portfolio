"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import type { Lang } from "@/lib/i18n-config";

type Props = {
  lang: Lang;
  links: { id: string; number: string; label: string }[];
  labels: { home: string; menu: string; language: string; theme: string };
};

export default function Navbar({ lang, links, labels }: Props) {
  const [active, setActive] = useState<string>();
  const menu = useRef<HTMLDivElement>(null);

  // Marca a seção que cruza a faixa logo abaixo do topo da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? undefined : current));
        }
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    document.querySelectorAll("main > section[aria-labelledby]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header px-6 font-mono">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4">
        <a
          href="#hero"
          title={labels.home}
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent"
        >
          <span aria-hidden className="pulse-dot" />
          BielmFranco
        </a>

        <nav className="hidden lg:block">
          <ul className="flex text-xs">
            {links.map(({ id, number, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className="nav-link">
                  <span aria-hidden className="hidden opacity-60 xl:inline">
                    {number}/
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher lang={lang} label={labels.language} />
          </div>
          <ThemeToggle label={labels.theme} />
          <button
            type="button"
            popoverTarget="site-menu"
            aria-label={labels.menu}
            className="icon-btn lg:hidden"
          >
            <Menu aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      {/* Popover nativo: Esc e clique fora já fecham o menu. */}
      <div ref={menu} id="site-menu" popover="auto" className="site-menu">
        <ul>
          {links.map(({ id, number, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => menu.current?.hidePopover()}
                className="flex min-h-12 items-center gap-3 border-b border-line px-6 text-sm uppercase tracking-wide text-soft"
              >
                <span aria-hidden className="text-accent">
                  {number}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex px-6 py-4 sm:hidden">
          <LanguageSwitcher lang={lang} label={labels.language} />
        </div>
      </div>
    </header>
  );
}
