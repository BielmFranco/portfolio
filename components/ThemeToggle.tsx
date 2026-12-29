"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { readTheme, saveTheme, subscribeTheme } from "@/lib/theme";

export default function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as const);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return saveTheme(next);

    // O tema novo se abre em círculo a partir do botão (ver ::view-transition no CSS).
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--reveal-x", `${left + width / 2}px`);
    root.style.setProperty("--reveal-y", `${top + height / 2}px`);
    root.dataset.themeChanging = "";
    document
      .startViewTransition(() => saveTheme(next))
      .finished.finally(() => delete root.dataset.themeChanging);
  };

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="icon-btn">
      <Sun aria-hidden className="size-4 light:hidden" />
      <Moon aria-hidden className="hidden size-4 light:block" />
    </button>
  );
}
