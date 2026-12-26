export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 grid-bg py-20 lg:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-mono text-purple-300">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse"></span>
            Case de Engenharia de Dados & Machine Learning • Hackathon
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.12]">
            Evite que alimentos vençam na estrada por atraso no <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">WMS legado</span>.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed">
            O <strong className="text-zinc-200">Previo</strong> combina séries temporais (<span className="font-mono text-purple-300">Prophet</span>) e gradient boosting (<span className="font-mono text-purple-300">XGBoost</span>) para prever gargalos na entrada de notas fiscais, custos extras de frota e o risco real de perecibilidade antes da carga sair da doca.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#simulador" className="rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-purple-500 transition-all glow-purple">
              Simular Risco de Carga
            </a>
            <a href="#hackathon" className="rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-zinc-200 hover:border-purple-500/50 hover:text-white transition-all">
              Ler Bastidores & Engenharia
            </a>
          </div>

          {/* Métricas rápidas */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80">
            <div>
              <p className="text-2xl font-bold text-white font-mono">Prophet</p>
              <p className="text-xs text-zinc-400">Sazonalidade de notas e picos de doca</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400 font-mono">XGBoost</p>
              <p className="text-xs text-zinc-400">Classificação de risco de vencimento</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400 font-mono">Next.js</p>
              <p className="text-xs text-zinc-400">React, TypeScript e API REST em Node.js</p>
            </div>
          </div>
        </div>

        {/* CARD VISUAL DO FLUXO LOGÍSTICO */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-zinc-800 bg-surface p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 rounded-full bg-rose-500"></div>
                <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                <span className="ml-2 font-mono text-xs text-zinc-400">pipeline_previo_inference.py</span>
              </div>
              <span className="rounded bg-purple-500/15 px-2 py-0.5 font-mono text-[11px] text-purple-300">EXEMPLO ILUSTRATIVO</span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/60 p-4">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span>1. Retenção de NF-e no WMS Legado</span>
                  <span className="font-mono text-amber-400">+14.5h atraso</span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full w-[78%] rounded-full bg-amber-500"></div>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/60 p-4">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span>2. Janela Restante de Shelf-Life</span>
                  <span className="font-mono text-rose-400">36h restantes</span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full w-[34%] rounded-full bg-rose-500"></div>
                </div>
              </div>

              <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-purple-200">Decisão Recomendada pelo Previo</span>
                  <span className="rounded-md bg-rose-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-300">ALERTA CRÍTICO</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Priorizar faturamento expresso da carga #4092 e redirecionar rota para CD regional (economia estimada de <strong className="text-emerald-400">R$ 18.400</strong> em perdas).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}
