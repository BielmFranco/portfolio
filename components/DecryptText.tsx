"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01<>/\\[]{}#$%&*+=";
const STEP_MS = 45;
const STEPS_PER_LETTER = 2;

/**
 * "Decifra" o texto uma vez, ao carregar. O texto real vem no HTML e a fonte é
 * monoespaçada, então nada muda de lugar. Quem usa deve dar aria-label ao
 * título, para o leitor de tela não ler os símbolos do meio da animação.
 */
export default function DecryptText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const solved = Math.floor(step / STEPS_PER_LETTER);
      el.textContent = Array.from(text, (char, i) =>
        i < solved ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      ).join("");
      step += 1;
      if (solved < text.length) timer = setTimeout(tick, STEP_MS);
    };
    timer = setTimeout(tick, delay);

    return () => {
      clearTimeout(timer);
      el.textContent = text;
    };
  }, [text, delay]);

  return <span ref={ref}>{text}</span>;
}
