export function Arquitetura() {
  return (
    <section id="arquitetura" className="py-20 border-b border-zinc-800/80 bg-alt">
    <div className="mx-auto max-w-6xl px-6">
      <div className="max-w-3xl mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">02. Arquitetura de Machine Learning</span>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Dois motores propostos: Tempo + Risco Tabular.</h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-surface p-8 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="rounded-md bg-indigo-500/15 px-3 py-1 font-mono text-xs font-semibold text-indigo-300">SÉRIES TEMPORAIS</span>
            <span className="font-mono text-xs text-zinc-500">Meta Prophet</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Previsão de Gargalos & Custos de Frota</h3>
          <p className="text-sm text-zinc-400 leading-relaxed mb-5">
            Captura padrões sazonais (fechamento de mês, safra, picos semanais de recebimento) para projetar o tempo médio de retenção de notas no WMS e a variação nos custos operacionais da frota.
          </p>
          <ul className="space-y-2 text-xs font-mono text-zinc-300">
            <li>• Tendência de fila de notas fiscais por turno</li>
            <li>• Sazonalidade de gasto por km rodado e ociosidade</li>
            <li>• Projeção de janela de liberação de doca</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-purple-500/30 bg-surface p-8 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="rounded-md bg-purple-500/15 px-3 py-1 font-mono text-xs font-semibold text-purple-300">GRADIENT BOOSTING</span>
            <span className="font-mono text-xs text-zinc-500">XGBoost Classifier/Regressor</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Score de Perecibilidade & Perda Financeira</h3>
          <p className="text-sm text-zinc-400 leading-relaxed mb-5">
            Cruza variáveis operacionais de cada embarque — tempo parado no WMS, distância da rota, tipo de perecível e custo do frete — para estimar a probabilidade de perda antes da partida.
          </p>
          <ul className="space-y-2 text-xs font-mono text-zinc-300">
            <li>• Probabilidade de vencimento antes do destino (%)</li>
            <li>• Estimativa financeira de perda (R$) por carga</li>
            <li>• Gatilho de priorização de expedição</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  );
}
