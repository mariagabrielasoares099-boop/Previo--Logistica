import { FotoHackathon } from "./FotoHackathon";

export function Bastidores() {
  return (
    <section id="hackathon" className="py-20 bg-alt">
    <div className="mx-auto max-w-6xl px-6">
      <div className="max-w-3xl mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-purple-400">04. Diário de Bordo & Engenharia Real</span>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Os perrengues na reta final do Hackathon (e o que eu aprendi).</h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Coluna Esquerda: Foto do Evento + Citação Principal */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-surface p-4">
            <FotoHackathon />
            <div className="mt-3 flex items-center justify-between text-xs text-zinc-400 px-1">
              <span>Hackathon • Projeto Previo</span>
              <span className="font-mono text-purple-400">Base44 + ML</span>
            </div>
          </div>

          <blockquote className="rounded-2xl border-l-4 border-purple-500 bg-surface p-6 text-sm text-zinc-300 leading-relaxed italic">
            “Em hackathon, o maior desafio raramente é fazer funcionar na primeira vez — é garantir estabilidade quando você começa a estressar a aplicação. No Base44, ganhei muita velocidade para tirar a ideia do papel, mas bati de frente com limitações de infraestrutura na reta final, como o rate limit rígido nas requisições e a falta de controle fino sobre o cache de deploy. No fim, o jogo virou quando parei de tratar como ferramenta no-code e passei a otimizar o fluxo de chamadas do frontend para respeitar os limites da plataforma.”
          </blockquote>
        </div>

        {/* Coluna Direita: Perrengues + Aprendizados Técnicos */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
              Os 2 Perrengues Arquiteturais na Reta Final
            </h3>
            <div className="space-y-4 text-sm text-zinc-400 leading-relaxed">
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
                <h4 className="font-semibold text-zinc-200 mb-1">1. Bloqueio por Rate Limit (Erro 429) sob estresse</h4>
                <p>
                  Ao simular o fluxo completo com várias requisições simultâneas e testes intensivos na mesma rede antes da avaliação, esbarrei no teto de requisições por minuto do Base44.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4">
                <h4 className="font-semibold text-zinc-200 mb-1">2. Dependência do SDK proprietário e cache de deploy</h4>
                <p>
                  Ao estruturar consultas mais complexas de dados, enfrentei o acoplamento com o <code className="text-purple-300">@base44/sdk</code>, limites de paginação e a necessidade de republicar o build inteiro para invalidar o cache da CDN.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-500/30 bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              O que eu aprendi nesse primeiro Hackathon
            </h3>
            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
              <div>
                <p className="font-semibold text-purple-300">• Otimização de chamadas e resiliência (sobre o Erro 429):</p>
                <p className="text-zinc-400 mt-1">
                  Velocidade de prototipação não substitui eficiência na comunicação com o backend. Em ambientes com rate limit rígido, gerenciar o estado no frontend, aplicar cache local e evitar requisições redundantes é o que impede a aplicação de cair na hora da demonstração.
                </p>
              </div>
              <div>
                <p className="font-semibold text-purple-300">• Trade-offs de velocidade vs. desacoplamento (sobre o SDK):</p>
                <p className="text-zinc-400 mt-1">
                  Aprendi na prática a avaliar o custo do vendor lock-in: plataformas all-in-one são imbatíveis para validar um MVP em horas, mas isolar regras de negócio da camada de dados é essencial quando o produto precisa escalar.
                </p>
              </div>
              <div className="pt-3 border-t border-zinc-800 text-xs text-zinc-300">
                <strong className="text-white">Resumo da lição:</strong> Ferramentas como o Base44 encurtam o caminho até o MVP, mas é a visão de engenharia — otimizar requisições e pensar em arquitetura — que sustenta o sistema na hora da verdade.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}
