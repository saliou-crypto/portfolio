import { Clock, PlayCircle } from "lucide-react";
import type { ProjectVideo } from "@/types/content";

/**
 * Vidéo de démonstration.
 * - Chargement seulement au clic (preload="none") : la page reste légère.
 * - Les vidéos verticales sont présentées dans un cadre de téléphone.
 */
export function VideoDemo({ video }: { video: ProjectVideo }) {
  const portrait = video.orientation === "portrait";

  const player = (
    <video
      controls
      preload="none"
      playsInline
      poster={video.poster}
      className={`block w-full bg-navy ${portrait ? "aspect-[9/16] rounded-[26px]" : "aspect-video rounded-xl"}`}
    >
      <source src={video.src} type="video/mp4" />
      Votre navigateur ne peut pas lire cette vidéo.{" "}
      <a href={video.src}>Télécharger la vidéo</a>.
    </video>
  );

  return (
    <figure className={`reveal ${portrait ? "grid items-center gap-6 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)] sm:gap-8" : ""}`}>
      {portrait ? (
        <div className="mx-auto w-full max-w-[260px] rounded-[34px] bg-navy p-2.5 shadow-[0_24px_60px_rgba(20,43,74,.3)] ring-1 ring-line-blue">
          {player}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-navy p-2 shadow-[0_24px_60px_rgba(20,43,74,.25)] ring-1 ring-line-blue sm:p-3">
          {player}
        </div>
      )}
      <figcaption className={portrait ? "" : "mt-4"}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold text-brand dark:text-sky">
          <span className="inline-flex items-center gap-1.5">
            <PlayCircle aria-hidden="true" className="size-4" /> Démonstration
          </span>
          {video.duration && (
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock aria-hidden="true" className="size-3.5" /> {video.duration} · sans son
            </span>
          )}
        </p>
        <p className="mt-1.5 text-lg font-bold leading-snug text-heading">{video.title}</p>
        {video.description && <p className="mt-1.5 text-[15px] text-body">{video.description}</p>}
      </figcaption>
    </figure>
  );
}
