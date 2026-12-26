export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-background/85 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#topo" className="flex items-center gap-3 group">
        {/* LOGO DO PREVIO: CAMINHÃO ESTILIZADO */}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 p-1.5 shadow-lg shadow-purple-900/40 transition-transform group-hover:scale-105">
          <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white">
            {/* Baú refrigerado do caminhão */}
            <rect x="3" y="8" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="2.2" fill="rgba(255,255,255,0.1)"/>
            {/* Linhas de telemetria/dados dentro do baú */}
            <path d="M7 13H15M7 17H12" stroke="#c084fc" strokeWidth="2" strokeLinecap="round"/>
            {/* Cabine do caminhão */}
            <path d="M22 13H27.5L32 18V23H22V13Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" fill="rgba(255,255,255,0.06)"/>
            {/* Para-brisa */}
            <path d="M24.5 15.2H27.2L29.5 17.8H24.5V15.2Z" fill="#e9d5ff"/>
            {/* Rodas */}
            <circle cx="9.5" cy="25.5" r="3" fill="#09090b" stroke="currentColor" strokeWidth="2.2"/>
            <circle cx="26.5" cy="25.5" r="3" fill="#09090b" stroke="currentColor" strokeWidth="2.2"/>
            {/* Eixo/Chassi */}
            <path d="M12.5 23H23.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <span className="text-xl font-extrabold tracking-tight text-white">Previo<span className="text-purple-400">.ai</span></span>
          <span className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400">Predictive Cold-Chain</span>
        </div>
      </a>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <a href="#problema" className="hover:text-white transition-colors">O Gargalo WMS</a>
        <a href="#arquitetura" className="hover:text-white transition-colors">Prophet + XGBoost</a>
        <a href="#simulador" className="hover:text-white transition-colors">Simulador de Risco</a>
        <a href="#hackathon" className="hover:text-white transition-colors">Bastidores Hackathon</a>
        <a href="#stack" className="hover:text-white transition-colors">Stack</a>
      </nav>

      <a href="#simulador" className="rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 transition-all shadow-md shadow-purple-900/30">
        Testar Modelo
      </a>
    </div>
  </header>
  );
}
