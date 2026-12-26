"use client";

import { useRef, useState } from "react";
import { BotaoTema } from "./BotaoTema";
import { LINKS } from "./links";
import { usePagina } from "./usePagina";

export function Header() {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const atual = usePagina();
  const links = LINKS.map(([href, texto]) => (
    <a key={href} className="nav-link aria-[current=page]:!text-[var(--accent-text)]" aria-current={href === `#${atual}` ? "page" : undefined} href={href} onClick={() => setAberto(false)}>{texto}</a>
  ));

  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !aberto) return;
        setAberto(false);
        botao.current?.focus();
      }}
    >
      <div className="container-ds flex items-center justify-between gap-4 py-4 lg:py-5">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          {/* LOGO DO PREVIO: CAMINHÃO ESTILIZADO */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-1.5">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[var(--text)]">
            {/* Baú refrigerado do caminhão */}
            <rect x="3" y="8" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="2.2" fill="rgba(255,255,255,0.1)"/>
            {/* Linhas de telemetria/dados dentro do baú */}
            <path d="M7 13H15M7 17H12" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round"/>
            {/* Cabine do caminhão */}
            <path d="M22 13H27.5L32 18V23H22V13Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" fill="rgba(255,255,255,0.06)"/>
            {/* Para-brisa */}
            <path d="M24.5 15.2H27.2L29.5 17.8H24.5V15.2Z" fill="#f59e0b"/>
            {/* Rodas */}
            <circle cx="9.5" cy="25.5" r="3" fill="var(--color-bg)" stroke="currentColor" strokeWidth="2.2"/>
            <circle cx="26.5" cy="25.5" r="3" fill="var(--color-bg)" stroke="currentColor" strokeWidth="2.2"/>
            {/* Eixo/Chassi */}
            <path d="M12.5 23H23.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        </div>
          <span>
            <span className="block text-xl font-extrabold tracking-tight">Previo<span className="text-accent">.ai</span></span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Predictive Cold-Chain</span>
          </span>
        </a>
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Principal">{links}</nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <BotaoTema />
          <a href="#simulador" className="btn btn--primary btn--sm hidden sm:inline-flex">Testar simulador</a>
          <button ref={botao} type="button" className="btn btn--secondary btn--sm lg:hidden" aria-expanded={aberto} aria-controls="menuMobile" onClick={() => setAberto(!aberto)}>
            Menu
          </button>
        </div>
      </div>
      <nav id="menuMobile" className="container-ds grid pb-3 lg:hidden" aria-label="Principal (celular)" hidden={!aberto}>
        {links}
      </nav>
    </header>
  );
}
