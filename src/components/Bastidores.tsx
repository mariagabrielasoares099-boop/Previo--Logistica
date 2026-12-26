import { FotoHackathon } from "./FotoHackathon";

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
            <li className="card">
              <span className="badge mb-3" data-nivel="critico">Erro 429</span>
              <h3 className="card__title">O rate limit apareceu sob estresse</h3>
              <p className="card__text">Várias requisições simultâneas e testes intensivos na mesma rede, antes da avaliação, bateram no teto por minuto do Base44.</p>
              <p className="mt-3 text-sm text-secondary"><strong className="text-accent">Aprendi:</strong> Cache local, estado no frontend e nada de requisição redundante.</p>
            </li>
            <li className="card">
              <span className="badge mb-3" data-nivel="critico">@base44/sdk</span>
              <h3 className="card__title">Acoplamento com o SDK proprietário</h3>
              <p className="card__text">Consultas mais complexas esbarraram no <code>@base44/sdk</code> e nos limites de paginação.</p>
              <p className="mt-3 text-sm text-secondary"><strong className="text-accent">Aprendi:</strong> Isolar a regra de negócio da camada de dados antes de precisar escalar.</p>
            </li>
            <li className="card">
              <span className="badge mb-3" data-nivel="critico">Cache de deploy</span>
              <h3 className="card__title">A versão nova não aparecia</h3>
              <p className="card__text">Sem controle fino do cache da CDN, foi preciso republicar o build inteiro para invalidá-lo.</p>
              <p className="mt-3 text-sm text-secondary"><strong className="text-accent">Aprendi:</strong> Testar a publicação cedo, não só o código.</p>
            </li>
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
