import { useSyncExternalStore } from "react";
import { PAGINAS } from "./links";

let ultima: string = PAGINAS[0][0];

/** Página atual a partir do endereço (#simulador etc.). Âncoras desconhecidas não trocam de página. */
function ler() {
  const hash = window.location.hash.slice(1);
  if (!hash) ultima = PAGINAS[0][0];
  else if (PAGINAS.some(([id]) => id === hash)) ultima = hash;
  return ultima;
}

function assinar(avisar: () => void) {
  window.addEventListener("hashchange", avisar);
  return () => window.removeEventListener("hashchange", avisar);
}

export const usePagina = () => useSyncExternalStore(assinar, ler, () => PAGINAS[0][0]);
