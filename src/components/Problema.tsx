export function Problema() {
  return (
    <section id="problema" className="section" aria-labelledby="problemaTitulo">
      <div className="container-ds">
        <div className="section-head">
          <p className="eyebrow">01. O problema</p>
          <h2 id="problemaTitulo" className="title">A nota trava, mas o relógio da validade não para.</h2>
          <p className="lede">Quando o WMS demora para liberar a nota fiscal, o caminhão sai atrasado e o custo logístico vira desperdício na estrada.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
        <article className="card">
          <span className="badge mb-4">01</span>
          <h3 className="card__title">Fila na entrada do WMS</h3>
          <p className="card__text">Lotes processados em filas lentas retêm cargas prontas na doca, sem visibilidade do impacto na validade.</p>
        </article>
        <article className="card">
          <span className="badge mb-4">02</span>
          <h3 className="card__title">Vencimento em trânsito</h3>
          <p className="card__text">Com o shelf-life já consumido no pátio, o alimento pode vencer na rota ou ser recusado pelo varejista.</p>
        </article>
        <article className="card">
          <span className="badge mb-4">03</span>
          <h3 className="card__title">Gasto duplo de frota</h3>
          <p className="card__text">Além da mercadoria perdida, há combustível, diárias de frota refrigerada e logística reversa.</p>
        </article>
        </div>
        <p className="bridge">Para agir antes da perda, são duas perguntas: <strong className="text-secondary">quando</strong> a fila vai travar e <strong className="text-secondary">quanto</strong> cada carga arrisca. <a className="link" href="#arquitetura">Veja a proposta</a>.</p>
      </div>
    </section>
  );
}
