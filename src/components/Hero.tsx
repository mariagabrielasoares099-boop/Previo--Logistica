const TECNOLOGIAS = [
  ["Prophet", "Prevê quando a fila de notas trava"],
  ["XGBoost", "Estima o risco de cada carga"],
  ["Next.js", "React, TypeScript e API REST"],
];

export function Hero() {
  return (
    <section className="section grid-bg">
      <div className="container-ds grid items-center gap-10 lg:grid-cols-3">
        <div className="min-w-0 space-y-6 lg:col-span-1">
          <p className="badge">Hackathon • Engenharia de Dados &amp; ML</p>
          <h1 className="text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-4xl">
            Evite que alimentos vençam na estrada por atraso no <span className="text-accent">WMS legado</span>.
          </h1>
          <p className="max-w-2xl text-muted leading-relaxed">
            O <strong className="text-secondary">Previo</strong> é um protótipo que propõe prever, antes de a carga sair da doca, o risco de ela vencer em trânsito e quanto isso custaria.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="#simulador" className="btn btn--primary">Simular risco de carga</a>
            <a href="#hackathon" className="btn btn--outline">Ler os bastidores</a>
          </div>
        </div>

        <div className="card min-w-0 lg:col-span-2" data-nivel="critico">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
            <p className="font-semibold">Exemplo de alerta</p>
            <span className="badge">ILUSTRATIVO</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="grid content-start gap-3 sm:col-span-2">
            <div className="card card--inset">
              <p className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-muted"><span>1. Retenção de NF-e no WMS</span><span className="font-mono" data-nivel="moderado"><span className="text-state">+14,5h de atraso</span></span></p>
              <div className="meter" data-nivel="moderado" aria-hidden="true"><div className="meter__fill w-[78%]"></div></div>
            </div>
            <div className="card card--inset">
              <p className="mb-2 flex flex-wrap justify-between gap-2 text-xs text-muted"><span>2. Janela restante de shelf-life</span><span className="font-mono text-state">36h restantes</span></p>
              <div className="meter" aria-hidden="true"><div className="meter__fill w-[34%]"></div></div>
            </div>
            </div>
            <div className="card card--inset card--accent">
              <p className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">Decisão sugerida <span className="badge badge--state">ALERTA CRÍTICO</span></p>
              <p className="text-xs leading-relaxed text-secondary">Priorizar o faturamento da carga #4092 e redirecionar a rota para o CD regional.</p>
            </div>
          </div>
        </div>
      </div>

      <dl className="container-ds mt-10 grid gap-3 sm:grid-cols-3">
        {TECNOLOGIAS.map(([nome, papel]) => (
          <div key={nome} className="card card--compact">
            <dt className="font-mono text-lg font-bold text-route">{nome}</dt>
            <dd className="card__text">{papel}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
