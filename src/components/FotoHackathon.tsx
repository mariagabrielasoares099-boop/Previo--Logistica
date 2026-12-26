"use client";

import { useEffect, useRef, useState } from "react";

const PADRAO = "/hackathon.jpg";
const MAX_BYTES = 5 * 1024 * 1024;
const TIPOS = ["image/jpeg", "image/png", "image/webp"];
const AJUDA = "JPG, PNG ou WebP até 5 MB. A foto fica só no seu navegador.";

/** Mostra a foto do evento e permite testar uma local, sem enviar nada ao servidor. */
export function FotoHackathon() {
  const [local, setLocal] = useState<string | null>(null);
  const [status, setStatus] = useState(AJUDA);
  const input = useRef<HTMLInputElement>(null);
  const [temPadrao, setTemPadrao] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setTemPadrao(true);
    img.src = PADRAO;
    return () => {
      img.onload = null;
    };
  }, []);

  const foto = local ?? (temPadrao ? PADRAO : null);

  function restaurar(mensagem = AJUDA) {
    setLocal(null);
    setStatus(mensagem);
    if (input.current) input.current.value = "";
  }

  function escolher(arquivo: File | undefined) {
    if (!arquivo) return;
    const tamanho = `${(arquivo.size / 1024 / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} MB`;
    if (!TIPOS.includes(arquivo.type)) return restaurar(`“${arquivo.name}” não foi aceito: use JPG, PNG ou WebP.`);
    if (arquivo.size > MAX_BYTES) return restaurar(`“${arquivo.name}” tem ${tamanho}; o limite é 5 MB.`);
    const leitor = new FileReader();
    leitor.onload = () => {
      setLocal(String(leitor.result));
      setStatus(`Prévia local: ${arquivo.name} (${tamanho}, formato válido).`);
    };
    leitor.readAsDataURL(arquivo);
  }

  return (
    <figure className="card">
      <div className="relative flex aspect-[2/1] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-zinc-600">
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element -- pode ser um data: URL do upload local
          <img
            src={foto}
            alt="Sala do hackathon: participantes assistindo a uma apresentação projetada"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => {
              if (local) restaurar("Não foi possível ler essa imagem. Tente outro arquivo.");
            }}
          />
        ) : (
          <p className="p-4 text-center text-sm text-muted">Nenhuma foto. Escolha uma abaixo.</p>
        )}
      </div>
      <figcaption className="mt-3 text-xs text-muted">Hackathon • Projeto Previo</figcaption>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input ref={input} id="foto" type="file" className="peer sr-only" accept={TIPOS.join(",")} aria-describedby="fotoStatus" onChange={(e) => escolher(e.target.files?.[0])} />
        <label htmlFor="foto" className="btn btn--secondary btn--sm peer-focus-visible:outline-2 peer-focus-visible:outline-purple-400">
          Testar outra foto
        </label>
        {local && (
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => { restaurar(); input.current?.focus(); }}>
            {temPadrao ? "Restaurar ./hackathon.jpg" : "Remover foto"}
          </button>
        )}
      </div>
      <p id="fotoStatus" role="status" className="mt-2 text-xs text-muted">{status}</p>
    </figure>
  );
}
