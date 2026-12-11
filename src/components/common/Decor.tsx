/**
 * Éléments décoratifs « plan d'architecte ».
 * Purement visuels : masqués aux lecteurs d'écran, placés derrière le contenu
 * (le parent doit avoir les classes `relative isolate overflow-hidden`).
 */
import { cn } from "@/lib/utils";

export function Glow({
  className,
  strength = 0.4,
  drift,
}: {
  className?: string;
  strength?: number;
  drift?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 rounded-full", drift && "animate-drift", className)}
      style={{
        background: `radial-gradient(circle, rgba(37,99,235,${strength}) 0%, rgba(37,99,235,${strength / 4}) 40%, transparent 68%)`,
      }}
    />
  );
}

export function Rings({ className, color = "rgba(96,165,250,.2)" }: { className?: string; color?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 rounded-full", className)}
      style={{
        background: `repeating-radial-gradient(circle, transparent 0 59px, ${color} 59px 60px)`,
        maskImage: "radial-gradient(circle, #000 35%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(circle, #000 35%, transparent 70%)",
      }}
    />
  );
}

export function MajorGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      style={{
        backgroundImage:
          "linear-gradient(rgba(96,165,250,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.16) 1px, transparent 1px)",
        backgroundSize: "160px 160px",
        maskImage: "linear-gradient(to bottom, #000, transparent 85%)",
        WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 85%)",
      }}
    />
  );
}

export function Ruler({ vertical = false, className }: { vertical?: boolean; className?: string }) {
  const dir = vertical ? "0deg" : "90deg";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10",
        vertical ? "inset-y-0 left-0 w-[18px]" : "inset-x-0 bottom-0 h-3 sm:h-[18px]",
        className,
      )}
      style={{
        backgroundImage: `repeating-linear-gradient(${dir}, rgba(96,165,250,.6) 0 1px, transparent 1px 80px), repeating-linear-gradient(${dir}, rgba(96,165,250,.32) 0 1px, transparent 1px 16px)`,
        backgroundSize: vertical ? "18px 100%, 9px 100%" : "100% 100%, 100% 50%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: vertical ? "left, left" : "bottom, bottom",
      }}
    />
  );
}

export function Crosshair({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      className={cn("pointer-events-none absolute -z-10", className)}
    >
      <path d="M9 0v18M0 9h18" stroke="#60A5FA" strokeOpacity=".7" strokeWidth="1.2" />
    </svg>
  );
}

export function Dots({ className, from = "top right" }: { className?: string; from?: string }) {
  const mask = `radial-gradient(ellipse at ${from}, #000 30%, transparent 75%)`;
  return (
    <div
      aria-hidden="true"
      className={cn("bg-dots pointer-events-none absolute -z-10", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}

export function WhiteGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 dark:opacity-10", className)}
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.75) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.75) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        maskImage: "linear-gradient(to bottom, #000, transparent 70%)",
        WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 70%)",
      }}
    />
  );
}
