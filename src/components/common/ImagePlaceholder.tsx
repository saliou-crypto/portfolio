import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Emplacement affiché tant que les captures réelles ne sont pas fournies. */
export function ImagePlaceholder({ label, className, dark }: { label: string; className?: string; dark?: boolean }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-2 text-sm font-semibold",
        dark ? "bg-navy text-sky-soft" : "bg-pale text-brand dark:text-sky",
        className,
      )}
    >
      <ImageIcon aria-hidden="true" className="size-7 opacity-70" strokeWidth={1.6} />
      {label}
    </div>
  );
}
