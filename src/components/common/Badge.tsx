import { cn } from "@/lib/utils";
import type { FeatureStatus, ProjectStatus } from "@/types/content";

export function Badge({
  children,
  tone = "blue",
  className,
}: {
  children: React.ReactNode;
  tone?: "blue" | "draft" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[13px] font-bold leading-tight",
        tone === "blue" && "bg-pale text-heading",
        tone === "draft" &&
          "border border-dashed border-slate-400 bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-mist",
        tone === "dark" && "bg-navy text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TechBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-line px-2.5 py-0.5 text-[13px] font-semibold text-body">
      {children}
    </span>
  );
}

const projectStatus: Record<ProjectStatus, { label: string; tone: "blue" | "draft" }> = {
  termine: { label: "Réalisé", tone: "blue" },
  "en-cours": { label: "En cours de développement", tone: "draft" },
  conception: { label: "En conception / développement", tone: "draft" },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const s = projectStatus[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

const featureStatus: Record<FeatureStatus, string> = {
  realise: "Réalisé",
  "en-cours": "En cours",
  prevu: "Prévu",
};

export function FeatureStatusBadge({ status }: { status: FeatureStatus }) {
  return (
    <Badge tone={status === "realise" ? "blue" : "draft"}>{featureStatus[status]}</Badge>
  );
}
