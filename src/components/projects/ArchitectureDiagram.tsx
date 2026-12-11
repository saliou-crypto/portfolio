import type { Architecture } from "@/types/content";

/** Schéma d'architecture simplifié : applications clientes ↕ serveur et données. */
export function ArchitectureDiagram({ architecture, large }: { architecture: Architecture; large?: boolean }) {
  const node = large ? "px-3 py-4 text-[15px]" : "px-1.5 py-2 text-[13px]";
  return (
    <figure className={`rounded-[14px] border border-line bg-surface ${large ? "p-5 sm:p-7" : "p-4"}`}>
      <figcaption className="mb-3 text-[13px] font-bold text-muted">Architecture</figcaption>
      <div className={`grid gap-2 ${architecture.clients.length >= 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {architecture.clients.map((n) => (
          <div key={n.name} className={`rounded-lg border border-line-blue bg-card text-center font-bold text-heading ${node}`}>
            {n.name}
            <span className="block font-medium text-muted">{n.tech}</span>
          </div>
        ))}
      </div>
      <p className={`text-center font-bold text-brand dark:text-sky ${large ? "my-3 text-[15px]" : "my-1.5 text-[13px]"}`}>
        ↕ {architecture.link}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {architecture.server.map((n) => (
          <div key={n.name} className={`rounded-lg bg-navy text-center font-bold text-white ${node}`}>
            {n.name}
            <span className="block font-medium text-[#b8c7de]">{n.tech}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
