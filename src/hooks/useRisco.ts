"use client";

import { useEffect, useRef, useState } from "react";
import { calcularRisco, type EntradaRisco, type ResultadoRisco } from "@/services/risk";

export type Origem = "api" | "cache" | "local";

const DEBOUNCE_MS = 350;

/** Debounce + cache + cancelamento: evita chamadas redundantes e o erro 429. */
export function useRisco(entrada: EntradaRisco) {
  const chave = JSON.stringify(entrada);
  const cache = useRef(new Map<string, ResultadoRisco>());
  const [remoto, setRemoto] = useState<{ chave: string; resultado: ResultadoRisco; origem: Origem } | null>(null);
  const [chamadas, setChamadas] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const salvo = cache.current.get(chave);
      if (salvo) {
        setRemoto({ chave, resultado: salvo, origem: "cache" });
        return;
      }
      try {
        setChamadas((n) => n + 1);
        const resposta = await fetch("/api/risco", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: chave,
          signal: controller.signal,
        });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
        const resultado = (await resposta.json()) as ResultadoRisco;
        cache.current.set(chave, resultado);
        setRemoto({ chave, resultado, origem: "api" });
      } catch {
        // Fica com o cálculo local, que já está na tela.
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [chave]);

  const atual = remoto?.chave === chave ? remoto : null;
  return {
    resultado: atual?.resultado ?? calcularRisco(entrada),
    origem: atual?.origem ?? ("local" as Origem),
    chamadas,
  };
}
