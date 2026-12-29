export type Theme = "dark" | "light";

const KEY = "portfolio-theme";

/** Roda antes da primeira pintura, para o tema salvo não piscar. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}})();`;

/** O atributo data-theme do <html> é a única fonte do tema atual. */
export const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function saveTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Sem armazenamento (navegação privada): vale só para esta visita.
  }
}

export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
