const ITENS = [
  { titulo: "React + TypeScript", texto: "Interface em componentes tipados, com hook próprio (useRisco) para o estado do simulador." },
  { titulo: "Next.js (App Router)", texto: "Server Components por padrão; só o simulador e a foto rodam no cliente." },
  { titulo: "Node.js + API REST", texto: "POST /api/risco com validação Zod, erros 400, 422 e 429 e limite de requisições." },
  { titulo: "HTML, CSS e JavaScript", texto: "Layout responsivo com Tailwind. A primeira versão foi feita em HTML e JavaScript puro." },
  { titulo: "Git e GitHub", texto: "Código versionado em repositório público, com testes da regra de cálculo e da API." },
  { titulo: "IA para programar", texto: "Esta versão foi desenvolvida com o apoio do Claude Code, um assistente de programação com IA." },
];

export function Stack() {
  return (
    <section id="stack" className="section" aria-labelledby="stackTitulo">
      <div className="container-ds">
        <div className="section-head">
          <p className="eyebrow">05. Stack e competências</p>
          <h2 id="stackTitulo" className="title">Do protótipo em HTML a uma aplicação Next.js.</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITENS.map((item) => (
            <li key={item.titulo} className="card">
              <h3 className="card__title">{item.titulo}</h3>
              <p className="card__text">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
