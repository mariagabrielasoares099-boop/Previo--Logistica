"use client";

import { useState } from "react";
import { useRisco } from "@/hooks/useRisco";
import { CENARIOS, LIMITES, type EntradaRisco, type NivelRisco } from "@/services/risk";

const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;

const CONTROLES: { campo: keyof EntradaRisco; rotulo: string; formatar: (v: number) => string; marcas: string[] }[] = [
  { campo: "atrasoWms", rotulo: "Atraso de entrada/liberação no WMS", formatar: (v) => `${v} horas`, marcas: ["1h (ágil)", "48h (crítico)"] },
  { campo: "shelfLife", rotulo: "Shelf-life total do produto", formatar: (v) => `${v} horas`, marcas: ["24h", "240h (10 dias)"] },
  { campo: "horasRota", rotulo: "Tempo estimado de rota", formatar: (v) => `${v} horas`, marcas: ["4h (local)", "96h (longa)"] },
  { campo: "valorCarga", rotulo: "Valor da carga + frete", formatar: brl, marcas: ["R$ 5 mil", "R$ 150 mil"] },
];

const NIVEIS: Record<NivelRisco, { selo: string; acao: string }> = {
  critico: { selo: "RISCO CRÍTICO DE PERDA", acao: "Priorizar a emissão da nota no WMS e redirecionar a carga para o centro de distribuição mais próximo." },
  moderado: { selo: "RISCO MODERADO", acao: "Antecipar o faturamento da NF-e na fila do WMS e evitar paradas intermediárias." },
  seguro: { selo: "OPERAÇÃO SEGURA", acao: "Liberação compatível com o shelf-life e a rota. Seguir o cronograma padrão da frota." },
};

const ORIGENS = { api: "resposta da API", cache: "cache local", local: "cálculo local" };
const PADRAO = CENARIOS[CENARIOS.length - 1].entrada;

export function Simulador() {
  const [entrada, setEntrada] = useState<EntradaRisco>(PADRAO);
  const { resultado, origem, chamadas } = useRisco(entrada);
  const nivel = NIVEIS[resultado.nivel];
  const igual = (c: EntradaRisco) => CONTROLES.every(({ campo }) => c[campo] === entrada[campo]);

  return (
    <section id="simulador" className="section" aria-labelledby="simuladorTitulo">
      <div className="container-ds">
        <div className="section-head">
          <p className="eyebrow">03. Simulador</p>
          <p className="badge mt-3 border border-[var(--accent-border)] !bg-[var(--accent-soft)] !text-[var(--accent-text)]">Simulação educacional do protótipo</p>
          <h2 id="simuladorTitulo" className="title">Veja o atraso virar risco.</h2>
          <p id="simAviso" className="lede">
            <strong className="text-secondary">Estimativa educacional de um protótipo.</strong> Os números vêm de uma fórmula
            heurística, não de modelos treinados, e não servem para decisões reais.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Cenários prontos">
          {CENARIOS.map((c) => (
            <button key={c.id} type="button" className="btn btn--secondary btn--sm" aria-pressed={igual(c.entrada)} onClick={() => setEntrada(c.entrada)}>
              {c.nome}
            </button>
          ))}
        </div>

        <div className="card grid gap-6 lg:grid-cols-3">
          <div className="min-w-0 space-y-4 lg:col-span-1">
            {CONTROLES.map(({ campo, rotulo, formatar, marcas }) => (
              <div key={campo}>
                <div className="field__head">
                  <label htmlFor={campo} className="font-medium">{rotulo}</label>
                  <output htmlFor={campo} className="field__value">{formatar(entrada[campo])}</output>
                </div>
                <input
                  id={campo}
                  type="range"
                  className="range"
                  {...LIMITES[campo]}
                  value={entrada[campo]}
                  aria-valuetext={formatar(entrada[campo])}
                  aria-describedby="simAviso"
                  onChange={(e) => setEntrada({ ...entrada, [campo]: Number(e.target.value) })}
                />
                <div className="field__marks" aria-hidden="true">
                  {marcas.map((m) => <span key={m}>{m}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div className="card card--inset flex min-w-0 flex-col justify-between gap-5 lg:col-span-2" data-nivel={resultado.nivel}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">Estimativa</p>
              <p role="status" className="badge badge--state">{nivel.selo}</p>
            </div>
            <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
              <div className="card card--inset">
                <p className="text-xs text-muted">Probabilidade de perda</p>
                <p className="stat text-state">{resultado.probabilidade}%</p>
              </div>
              <div className="card card--inset">
                <p className="text-xs text-muted">Prejuízo potencial</p>
                <p className="stat">{brl(resultado.prejuizo)}</p>
              </div>
            </div>
            <div>
              <p className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-muted">
                <span>Vida útil consumida (WMS + estrada)</span>
                <span className="font-mono text-secondary">{resultado.horasTotais}h / {entrada.shelfLife}h ({resultado.consumoPct}%)</span>
              </p>
              <div className="meter" aria-hidden="true">
                <div className="meter__fill" style={{ width: `${resultado.consumoPct}%` }} />
              </div>
            </div>
            <div className="space-y-3">
              <p className="card card--inset text-xs leading-relaxed text-secondary">
                <strong className="text-state">Ação sugerida:</strong> {nivel.acao}
              </p>
              <p className="font-mono text-[11px] text-muted">Fonte: {ORIGENS[origem]} · chamadas à API nesta visita: {chamadas}</p>
            </div>
          </div>
        </div>
        <p className="bridge">
          O cache e o controle de chamadas vieram de um tropeço real. <a className="link" href="#hackathon">Os bastidores contam qual</a>.
        </p>
      </div>
    </section>
  );
}
