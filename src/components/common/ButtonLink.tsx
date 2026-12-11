import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "outline-light" | "light" | "navy";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_8px_24px_rgba(37,99,235,.35)] hover:bg-[#1d4fd8]",
  outline:
    "border border-heading text-heading hover:bg-pale",
  "outline-light":
    "border border-white/40 text-white hover:bg-white/10",
  light: "bg-white text-navy hover:bg-pale",
  navy: "bg-navy text-white hover:bg-navy-soft dark:bg-brand dark:hover:bg-[#1d4fd8]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  download,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  download?: boolean;
  external?: boolean;
}) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-6 font-bold transition-colors",
    variants[variant],
    className,
  );

  if (download || external) {
    return (
      <a
        href={href}
        className={classes}
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
