"use client";

import { useEffect, useState } from "react";

/** Mostra public/hackathon.jpg se existir; senão, permite pré-visualizar uma foto local. */
export function FotoHackathon() {
  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setFoto("/hackathon.jpg");
    img.src = "/hackathon.jpg";
    return () => {
      img.onload = null;
    };
  }, []);

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-zinc-700 bg-zinc-900/80 p-6 text-center">
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element -- pode ser um data: URL do upload local
        <img src={foto} alt="Foto do Hackathon Previo" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="space-y-3">
          <p className="text-xs font-medium text-zinc-300">Foto do Hackathon</p>
          <label className="inline-block cursor-pointer rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-700">
            Carregar foto local
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const arquivo = e.target.files?.[0];
                if (!arquivo) return;
                const leitor = new FileReader();
                leitor.onload = () => setFoto(String(leitor.result));
                leitor.readAsDataURL(arquivo);
              }}
            />
          </label>
        </div>
      )}
    </div>
  );
}
