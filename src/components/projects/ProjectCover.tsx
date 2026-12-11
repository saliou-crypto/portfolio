import Image from "next/image";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import type { Project } from "@/types/content";

/** Image principale d'un projet, ou un emplacement tant qu'aucune capture n'est fournie. */
export function ProjectCover({
  project,
  className = "",
  dark,
  priority,
  sizes = "(min-width: 1024px) 600px, 100vw",
}: {
  project: Project;
  className?: string;
  dark?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const cover = project.images[0];
  if (!cover) {
    return <ImagePlaceholder dark={dark} label={`Capture ${project.title} à venir`} className={className} />;
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
