import { LINKS } from "./links";

export function Rodape() {
  return (
    <footer className="relative z-[1] py-10">
    <div className="container-ds grid gap-8 text-sm sm:grid-cols-3">
      <div>
        <p className="font-bold">Previo<span className="text-accent">.ai</span></p>
        <p className="card__text mt-2">Protótipo de hackathon sobre risco logístico de perecíveis, desenvolvido por Maria Gabriela Soares.</p>
      </div>
      <nav aria-label="Seções">
        <p className="font-semibold">Navegação</p>
        <div className="mt-2 grid">
          {LINKS.map(([href, texto]) => <a key={href} className="nav-link" href={href}>{texto}</a>)}
        </div>
      </nav>
      <nav aria-label="Projeto">
        <p className="font-semibold">Projeto</p>
        <div className="mt-2 grid">
          <a className="nav-link" href="https://previo-logistica.vercel.app">Demo na Vercel</a>
          <a className="nav-link" href="https://github.com/mariagabrielasoares099-boop/Previo-Logistica">Primeira versão (HTML e JS)</a>
          <a className="nav-link" href="https://github.com/mariagabrielasoares099-boop/Previo--Logistica">Código desta versão</a>
        </div>
      </nav>
    </div>
  </footer>
  );
}
