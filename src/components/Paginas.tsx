"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import { PAGINAS } from "./links";
import { usePagina } from "./usePagina";

/** Mostra uma seção por vez. As outras ficam no DOM, então o simulador não perde o estado. */
export function Paginas({ children }: { children: ReactNode }) {
  const atual = usePagina();
  const indice = PAGINAS.findIndex(([id]) => id === atual);
  const anterior = useRef(atual);

  useEffect(() => {
    if (anterior.current === atual) return;
    anterior.current = atual;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [atual]);

  const ir = (i: number) => {
    window.location.hash = PAGINAS[i][0];
  };

  return (
    <>
      {Children.map(children, (secao, i) => (
        <div hidden={i !== indice}>{secao}</div>
      ))}
      <nav className="pager container-ds" aria-label="Paginação">
        <button type="button" className="btn btn--secondary btn--sm" disabled={indice === 0} onClick={() => ir(indice - 1)}>
          ← Anterior
        </button>
        {PAGINAS.map(([id, nome], i) => (
          <button key={id} type="button" className="btn btn--secondary btn--sm" aria-label={`Página ${i + 1}: ${nome}`} aria-current={i === indice ? "page" : undefined} onClick={() => ir(i)}>
            {i + 1}
          </button>
        ))}
        <button type="button" className="btn btn--secondary btn--sm" disabled={indice === PAGINAS.length - 1} onClick={() => ir(indice + 1)}>
          Próxima →
        </button>
      </nav>
    </>
  );
}
