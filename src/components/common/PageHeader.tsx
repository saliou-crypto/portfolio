import Link from "next/link";
import { Crosshair, Glow, MajorGrid, Ruler } from "./Decor";

/** Bandeau bleu nuit en haut des pages intérieures. */
export function PageHeader({
  title,
  intro,
  breadcrumb,
  children,
}: {
  title: string;
  intro?: string;
  breadcrumb?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-blueprint relative isolate overflow-hidden text-white">
      <Glow drift className="-right-48 -top-40 size-[640px]" strength={0.34} />
      <MajorGrid />
      <Ruler />
      <Crosshair className="right-[6%] top-10" />
      <div className="mx-auto max-w-[1200px] px-5 pb-14 pt-10 sm:px-10 sm:pb-18 sm:pt-14">
        {breadcrumb && (
          <nav aria-label="Fil d'Ariane" className="mb-5 text-sm font-semibold text-sky-soft">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((item) => (
                <li key={item.href} className="flex items-center gap-2">
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
              <li aria-current="page" className="text-white">
                {title}
              </li>
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl text-[36px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-mist sm:text-[17px]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
