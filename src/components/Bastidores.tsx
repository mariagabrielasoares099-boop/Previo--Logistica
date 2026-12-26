import { FotoHackathon } from "./FotoHackathon";

const PERRENGUES = [
  {
    tag: "Erro 429",
    titulo: "Rate limit sob estresse",
    gargalo: "Requisições simultâneas e testes intensivos bateram no teto por minuto do Base44.",
    decisao: "Otimizar as chamadas do frontend: guardar estado, usar cache local e cortar repetições.",
    aprendizado: "Velocidade de protótipo não substitui eficiência na comunicação com o backend.",
  },
  {
    tag: "@base44/sdk",
    titulo: "Acoplamento com o SDK",
    gargalo: "Consultas mais complexas esbarraram no SDK proprietário e nos limites de paginação.",
    decisao: "Nesta versão, a regra de cálculo ficou isolada em um serviço, sem depender da plataforma.",
    aprendizado: "Separar a regra de negócio da plataforma é o que deixa o produto crescer.",
  },
  {
    tag: "Cache de deploy",
    titulo: "A versão nova não aparecia",
    gargalo: "Sem controle fino do cache da CDN na reta final.",
    decisao: "Republicar o build inteiro para invalidar o cache.",
    aprendizado: "Testar a publicação cedo, não só o código.",
  },
];

export function Bastidores() {
  return (
    <section id="hackathon" className="section section--alt" aria-labelledby="hackathonTitulo">
      <div className="container-ds">
        <div className="section-head">
          <p className="eyebrow">04. Bastidores</p>
          <h2 id="hackathonTitulo" className="title">Três perrengues na reta final, e o que cada um ensinou.</h2>
          <p className="lede">Meu primeiro hackathon. O Base44 deu velocidade para tirar a ideia do papel; os limites apareceram na hora de estressar a aplicação.</p>
        </div>

        <ol className="grid gap-4 md:grid-cols-3">
          {PERRENGUES.map((p) => (
            <li key={p.tag} className="card">
              <span className="badge mb-3">{p.tag}</span>
              <h3 className="card__title">{p.titulo}</h3>
              <dl className="steps">
                <div><dt>Gargalo</dt><dd>{p.gargalo}</dd></div>
                <div><dt>↓ Decisão</dt><dd>{p.decisao}</dd></div>
                <div><dt>↓ Aprendizado</dt><dd>{p.aprendizado}</dd></div>
              </dl>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid items-start gap-4 lg:grid-cols-2">
          <FotoHackathon />

          <div className="space-y-4">
            <blockquote className="card quote">“Em hackathon, o maior desafio raramente é fazer funcionar na primeira vez — é garantir estabilidade quando você começa a estressar a aplicação. No Base44, ganhei muita velocidade para tirar a ideia do papel, mas bati de frente com limitações de infraestrutura na reta final, como o rate limit rígido nas requisições e a falta de controle fino sobre o cache de deploy. No fim, o jogo virou quando parei de tratar como ferramenta no-code e passei a otimizar o fluxo de chamadas do frontend para respeitar os limites da plataforma.”</blockquote>
            <p className="card card--accent text-sm leading-relaxed text-secondary"><strong>Resumo da lição:</strong> ferramentas como o Base44 encurtam o caminho até o MVP, mas é a visão de engenharia que sustenta o sistema na hora da verdade.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
