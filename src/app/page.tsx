import { Arquitetura } from "@/components/Arquitetura";
import { Bastidores } from "@/components/Bastidores";
import { FundoReativo } from "@/components/FundoReativo";
import { Paginas } from "@/components/Paginas";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problema } from "@/components/Problema";
import { Rodape } from "@/components/Rodape";
import { Simulador } from "@/components/Simulador";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <FundoReativo />
      <a className="btn btn--primary btn--sm skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" className="relative z-[1]">
        <Paginas>
        <Hero />
        <Problema />
        <Arquitetura />
        <Simulador />
        <Bastidores />
        <Stack />
        </Paginas>
      </main>
      <Rodape />
    </>
  );
}
