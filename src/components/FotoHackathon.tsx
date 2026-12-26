import Image from "next/image";

export function FotoHackathon() {
  return (
    <figure className="card">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl border border-[var(--border)]">
        <Image
          src="/hackathon.jpg"
          alt="Sala do hackathon: participantes assistindo a uma apresentação projetada"
          fill
          sizes="(min-width: 1024px) 33rem, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-3 text-xs text-muted">Hackathon • Projeto Previo</figcaption>
    </figure>
  );
}
