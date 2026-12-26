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
    <section id="stack" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">05. Stack e competências</span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Do protótipo em HTML a uma aplicação Next.js.</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITENS.map((item) => (
            <div key={item.titulo} className="rounded-2xl border border-zinc-800 bg-surface p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{item.titulo}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
