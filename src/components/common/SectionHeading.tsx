import Link from "next/link";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  intro,
  link,
  light,
  className,
}: {
  title: string;
  intro?: string;
  link?: { href: string; label: string };
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("reveal mb-9 flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="max-w-2xl">
        <h2
          className={cn(
            "text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-4xl",
            light ? "text-white" : "text-heading",
          )}
        >
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-3", light ? "text-mist" : "text-muted")}>{intro}</p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="font-bold text-brand hover:text-heading dark:text-sky dark:hover:text-white"
        >
          {link.label} →
        </Link>
      )}
    </div>
  );
}
