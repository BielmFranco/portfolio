"use client";

import { useEffect, useRef } from "react";
import { subscribeTheme } from "@/lib/theme";

const CHARS = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ";
const CELL = 16;
const FRAME_MS = 60;

/**
 * Chuva de caracteres do hero e das imagens. Só anima com o canvas na tela e a aba visível;
 * com movimento reduzido, desenha um quadro parado.
 */
export default function MatrixRain({ className = "matrix-rain" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let colors = { fade: "", rain: "", lead: "" };
    let onScreen = true;
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.fillStyle = colors.fade;
      ctx.fillRect(0, 0, width, height);
      drops.forEach((row, col) => {
        ctx.fillStyle = Math.random() > 0.97 ? colors.lead : colors.rain;
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], col * CELL, row * CELL);
        drops[col] = row * CELL > height && Math.random() > 0.96 ? 0 : row + 1;
      });
    };

    const reset = () => {
      const css = getComputedStyle(canvas);
      colors = {
        fade: css.getPropertyValue("--rain-fade"),
        rain: css.getPropertyValue("--accent"),
        lead: css.getPropertyValue("--foreground"),
      };
      const dpr = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      ctx.font = `14px ${css.fontFamily}`;
      const rows = Math.ceil(height / CELL);
      drops = Array.from({ length: Math.ceil(width / CELL) }, () => Math.floor(Math.random() * rows));
      // Já começa com rastro, em vez de uma tela vazia enchendo aos poucos.
      for (let i = 0; i < 40; i++) draw();
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (!still && onScreen && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(reset);
    resize.observe(canvas);
    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visible.observe(canvas);
    const unsubscribeTheme = subscribeTheme(reset);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      unsubscribeTheme();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
