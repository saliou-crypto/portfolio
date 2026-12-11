import Image from "next/image";
import type { ProjectImage } from "@/types/content";

function Shot({ image, portrait }: { image: ProjectImage; portrait?: boolean }) {
  return (
    <figure>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block overflow-hidden rounded-xl border border-line bg-pale ${portrait ? "aspect-[9/20]" : "aspect-[16/10]"}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={portrait ? "(min-width: 1024px) 240px, 33vw" : "(min-width: 1024px) 420px, 100vw"}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
        <span className="sr-only">(ouvrir en grand)</span>
      </a>
      {image.caption && <figcaption className="mt-2 text-[13px] font-semibold text-muted">{image.caption}</figcaption>}
    </figure>
  );
}

/** Galerie de captures : écrans larges en 2 colonnes, écrans mobiles en portrait. */
export function Gallery({ images }: { images: ProjectImage[] }) {
  const diagrams = images.filter((i) => i.device === "diagram");
  const wide = images.filter((i) => i.device !== "mobile" && i.device !== "diagram");
  const mobile = images.filter((i) => i.device === "mobile");
  return (
    <div className="space-y-8">
      {diagrams.map((img) => (
        <figure key={img.src}>
          <a
            href={img.src}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block aspect-[16/7] overflow-hidden rounded-xl border border-line bg-white"
          >
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-contain p-2" />
            <span className="sr-only">(ouvrir en grand)</span>
          </a>
          {img.caption && <figcaption className="mt-2 text-[13px] font-semibold text-muted">{img.caption}</figcaption>}
        </figure>
      ))}
      {wide.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {wide.map((img) => (
            <Shot key={img.src} image={img} />
          ))}
        </div>
      )}
      {mobile.length > 0 && (
        <div className={`grid grid-cols-2 gap-4 rounded-2xl bg-navy p-5 sm:gap-6 sm:p-8 [&_figcaption]:text-sky-soft ${mobile.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
          {mobile.map((img) => (
            <Shot key={img.src} image={img} portrait />
          ))}
        </div>
      )}
    </div>
  );
}
