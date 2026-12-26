export function Arquitetura() {
  return (
    <section id="arquitetura" className="section section--alt" aria-labelledby="arquiteturaTitulo">
      <div className="container-ds">
        <div className="section-head">
          <p className="eyebrow">02. Arquitetura proposta</p>
          <h2 id="arquiteturaTitulo" className="title">Um modelo para o tempo, outro para o risco.</h2>
          <p className="lede"><strong className="text-secondary">Em uma frase:</strong> o Prophet prevê o atraso e o XGBoost transforma esse atraso em risco e prejuízo por carga.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="card">
            <p className="badge mb-4">1. QUANDO • Prophet</p>
            <h3 className="card__title">Previsão de gargalos e custo de frota</h3>
            <ul className="card__text list-disc space-y-1 pl-5">
              <li>Fila de notas fiscais por turno</li>
              <li>Sazonalidade: fechamento de mês, safra, picos semanais</li>
              <li>Janela provável de liberação de doca</li>
            </ul>
          </article>
          <article className="card card--accent">
            <p className="badge mb-4">2. QUANTO • XGBoost</p>
            <h3 className="card__title">Risco de vencimento e perda financeira</h3>
            <ul className="card__text list-disc space-y-1 pl-5">
              <li>Entradas: atraso no WMS, rota, tipo de perecível e frete</li>
              <li>Saídas: probabilidade de vencer e perda estimada (R$)</li>
              <li>Gatilho para priorizar a expedição</li>
            </ul>
          </article>
        </div>
        <p className="bridge">Os modelos não estão treinados neste protótipo. O <a className="link" href="#simulador">simulador abaixo</a> usa uma fórmula simples para mostrar como as variáveis se combinam.</p>
      </div>
    </section>
  );
}
