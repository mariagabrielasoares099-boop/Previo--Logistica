export function Problema() {
  return (
    <section id="problema" className="py-20 border-b border-zinc-800/80">
    <div className="mx-auto max-w-6xl px-6">
      <div className="max-w-3xl mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">01. O Problema da Indústria Alimentícia</span>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Quando o sistema legado trava a nota, o relógio da validade não para.</h2>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Indústrias alimentícias operam com margens apertadas e produtos altamente perecíveis. Quando o WMS legado demora horas ou dias para processar a entrada e liberação fiscal das notas, o caminhão sai atrasado — transformando custo logístico em desperdício na estrada.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-surface p-6">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 font-mono font-bold">01</div>
          <h3 className="text-lg font-semibold text-white mb-2">Gargalo de Entrada no WMS</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Sistemas legados processam lotes em filas lentas. A demora na escrituração e liberação de notas retém cargas prontas na doca sem visibilidade do impacto no prazo de validade.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-surface p-6">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 font-mono font-bold">02</div>
          <h3 className="text-lg font-semibold text-white mb-2">Vencimento em Trânsito</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Com o shelf-life consumido ainda dentro do pátio, o alimento corre o risco de vencer no meio da rota de distribuição ou ser recusado pelo varejista na entrega.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-surface p-6">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 font-mono font-bold">03</div>
          <h3 className="text-lg font-semibold text-white mb-2">Gasto Duplo de Frota</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Além do prejuízo da mercadoria perdida, a empresa arca com combustível, diárias de frota refrigerada e logística reversa de cargas devolvidas.
          </p>
        </div>
      </div>
    </div>
  </section>
  );
}
