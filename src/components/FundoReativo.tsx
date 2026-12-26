"use client";

import { useEffect } from "react";

/** Brilho que segue o ponteiro, suavizado por requestAnimationFrame. Só decorativo. */
export function FundoReativo() {
  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)");
    const raiz = document.documentElement;
    let alvoX = window.innerWidth * 0.5;
    let alvoY = window.innerHeight * 0.3;
    let x = alvoX;
    let y = alvoY;
    let quadro = 0;

    function passo() {
      x += (alvoX - x) * 0.08;
      y += (alvoY - y) * 0.08;
      raiz.style.setProperty("--mx", `${x}px`);
      raiz.style.setProperty("--my", `${y}px`);
      // para quando chega: sem loop ocioso gastando bateria
      quadro = Math.abs(alvoX - x) + Math.abs(alvoY - y) > 0.5 ? requestAnimationFrame(passo) : 0;
    }

    function mover(e: PointerEvent) {
      if (reduz.matches) return;
      alvoX = e.clientX;
      alvoY = e.clientY;
      if (!quadro) quadro = requestAnimationFrame(passo);
    }

    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      cancelAnimationFrame(quadro);
    };
  }, []);

  return <div className="bg-reactive" aria-hidden="true" />;
}
