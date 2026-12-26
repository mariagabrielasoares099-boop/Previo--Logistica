"use client";

import { useState } from "react";
import { useRisco } from "@/hooks/useRisco";
import { LIMITES, type EntradaRisco, type NivelRisco } from "@/services/risk";

const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;

const CONTROLES: { campo: keyof EntradaRisco; rotulo: string; formatar: (v: number) => string; marcas: string[] }[] = [
  { campo: "atrasoWms", rotulo: "Atraso de entrada/liberação no WMS", formatar: (v) => `${v} horas`, marcas: ["1h (Ágil)", "24h (Gargalo)", "48h (Crítico)"] },
  { campo: "shelfLife", rotulo: "Shelf-life total do produto", formatar: (v) => `${v} horas`, marcas: ["24h (Ultra-perecível)", "240h (10 dias)"] },
  { campo: "horasRota", rotulo: "Tempo estimado de rota", formatar: (v) => `${v} horas`, marcas: ["4h (Local)", "96h (Longa distância)"] },
  { campo: "valorCarga", rotulo: "Valor da carga + frete", formatar: brl, marcas: ["R$ 5 mil", "R$ 150 mil"] },
];

const ESTILOS: Record<NivelRisco, { selo: string; badge: string; texto: string; barra: string; acao: string }> = {
  critico: {
    selo: "RISCO CRÍTICO DE PERDA",
    badge: "bg-rose-500/20 text-rose-300",
    texto: "text-rose-400",
    barra: "bg-rose-500",
    acao: "Alta chance de vencimento em trânsito. Priorizar a emissão da nota fiscal no WMS e redirecionar a carga para o centro de distribuição mais próximo.",
  },
  moderado: {
    selo: "RISCO MODERADO",
    badge: "bg-amber-500/20 text-amber-300",
    texto: "text-amber-400",
    barra: "bg-amber-500",
    acao: "Antecipar o faturamento da NF-e na fila do WMS e evitar paradas intermediárias para preservar a margem de entrega no cliente.",
  },
  seguro: {
    selo: "OPERAÇÃO SEGURA",
    badge: "bg-emerald-500/20 text-emerald-300",
    texto: "text-emerald-400",
    barra: "bg-emerald-500",
    acao: "Janela de liberação compatível com o shelf-life e o tempo de rota. Seguir o cronograma padrão da frota.",
  },
};

const ORIGENS = { api: "resposta da API", cache: "cache local", local: "cálculo local" };

export function Simulador() {
  const [entrada, setEntrada] = useState<EntradaRisco>({ atrasoWms: 14, shelfLife: 72, horasRota: 28, valorCarga: 35000 });
  const { resultado, origem, chamadas } = useRisco(entrada);
  const estilo = ESTILOS[resultado.nivel];

  return (
    <div className="grid gap-8 rounded-2xl border border-zinc-800 bg-surface p-6 sm:p-8 lg:grid-cols-2">
      <div className="space-y-6">
        {CONTROLES.map(({ campo, rotulo, formatar, marcas }) => (
          <div key={campo}>
            <div className="mb-2 flex justify-between gap-4 text-sm">
              <label htmlFor={campo} className="font-medium text-zinc-200">{rotulo}</label>
              <span className="shrink-0 font-mono font-bold text-purple-400">{formatar(entrada[campo])}</span>
            </div>
            <input
              id={campo}
              type="range"
              {...LIMITES[campo]}
              value={entrada[campo]}
              onChange={(e) => setEntrada({ ...entrada, [campo]: Number(e.target.value) })}
              className="w-full cursor-pointer accent-purple-500"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-zinc-500">
              {marcas.map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-xl border border-zinc-800 bg-background p-6">
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">Resultado da simulação</span>
            <span role="status" className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${estilo.badge}`}>{estilo.selo}</span>
          </div>
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <p className="text-xs text-zinc-400">Probabilidade de perda</p>
              <p className={`mt-1 font-mono text-3xl font-extrabold ${estilo.texto}`}>{resultado.probabilidade}%</p>
            </div>
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
              <p className="text-xs text-zinc-400">Prejuízo potencial</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-white sm:text-3xl">{brl(resultado.prejuizo)}</p>
            </div>
          </div>
          <div className="mb-1.5 flex justify-between text-xs text-zinc-400">
            <span>Consumo da vida útil (WMS + estrada)</span>
            <span className="font-mono text-zinc-200">{resultado.horasTotais}h / {entrada.shelfLife}h ({resultado.consumoPct}%)</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">
            <div className={`h-full rounded-full transition-all duration-300 ${estilo.barra}`} style={{ width: `${resultado.consumoPct}%` }} />
          </div>
        </div>
        <div className="space-y-3">
          <p className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 text-xs leading-relaxed text-zinc-300">
            <strong className={estilo.texto}>Ação sugerida:</strong> {estilo.acao}
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Fonte: {ORIGENS[origem]} · chamadas à API nesta visita: {chamadas}
          </p>
          <p className="text-[11px] text-zinc-500">
            Simulação com fórmula heurística. Os modelos Prophet e XGBoost são a arquitetura proposta e não estão treinados aqui.
          </p>
        </div>
      </div>
    </div>
  );
}
