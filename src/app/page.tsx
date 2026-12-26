import { Arquitetura } from "@/components/Arquitetura";
import { Bastidores } from "@/components/Bastidores";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { Simulador } from "@/components/Simulador";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <Header />
      <main id="topo">
        <Hero />
        <Problema />
        <Arquitetura />
        <section id="simulador" className="border-b border-zinc-800/80 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-widest text-purple-400">03. Demonstração interativa</span>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Simulador de Risco Logístico Previo</h2>
              <p className="mt-3 text-zinc-400">
                Ajuste os parâmetros para simular como o atraso na entrada de notas no WMS legado afeta o risco de
                vencimento e o custo da operação.
              </p>
            </div>
            <Simulador />
          </div>
        </section>
        <Bastidores />
        <Stack />
      </main>
      <footer className="border-t border-zinc-800/80 py-10 text-center text-xs text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p><span className="font-bold text-zinc-300">Previo.ai</span> • Estudo de Machine Learning (Prophet + XGBoost)</p>
          <p>
            Desenvolvido por Maria Gabriela Soares •{" "}
            <a className="underline hover:text-white" href="https://github.com/mariagabrielasoares099-boop/Previo--Logistica">
              Código no GitHub
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
