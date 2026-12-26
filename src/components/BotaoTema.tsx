"use client";

import { useSyncExternalStore } from "react";

function assinar(avisar: () => void) {
  window.addEventListener("tema", avisar);
  return () => window.removeEventListener("tema", avisar);
}

export function BotaoTema() {
  const claro = useSyncExternalStore(assinar, () => document.documentElement.dataset.tema === "claro", () => false);

  function trocar() {
    const tema = claro ? "escuro" : "claro";
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("previo-tema", tema);
    } catch {
      // armazenamento bloqueado: o tema vale só nesta visita
    }
    window.dispatchEvent(new Event("tema"));
  }

  const rotulo = claro ? "Usar tema escuro" : "Usar tema claro";
  return (
    <button type="button" className="btn btn--secondary btn--sm" onClick={trocar} aria-label={rotulo} title={rotulo}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {claro ? (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
      <span className="hidden lg:inline">{claro ? "Escuro" : "Claro"}</span>
    </button>
  );
}
