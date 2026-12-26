// Janela fixa em memória. Na Vercel cada instância tem a própria contagem,
// então é uma proteção de melhor esforço, suficiente para uma demonstração.

export function criarRateLimiter(limite: number, janelaMs: number) {
  const janelas = new Map<string, { inicio: number; total: number }>();

  return function consumir(chave: string, agora = Date.now()) {
    if (janelas.size > 1000) {
      for (const [k, j] of janelas) if (agora - j.inicio >= janelaMs) janelas.delete(k);
    }
    let janela = janelas.get(chave);
    if (!janela || agora - janela.inicio >= janelaMs) {
      janela = { inicio: agora, total: 0 };
      janelas.set(chave, janela);
    }
    janela.total += 1;
    return {
      permitido: janela.total <= limite,
      esperarSegundos: Math.ceil((janela.inicio + janelaMs - agora) / 1000),
    };
  };
}
