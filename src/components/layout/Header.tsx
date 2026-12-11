"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Ferme le menu mobile après une navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-sky/20 bg-navy/90 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-5 px-5 py-3 sm:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Accueil — Cheikh Saliou DIENG">
          <span className="flex size-10 items-center justify-center rounded-[10px] border-[1.5px] border-sky text-sm font-extrabold">
            {profile.initials}
          </span>
          <span className="font-bold">
            <span className="hidden sm:inline">{profile.fullName}</span>
            <span className="sm:hidden">C. S. DIENG</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "rounded-lg px-2.5 py-2.5 text-sm font-semibold transition-colors hover:text-white",
                isActive(pathname, item.href) ? "text-white" : "text-[#b8c7de]",
              )}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
        </nav>

        <div className="flex items-center gap-1.5 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex size-11 items-center justify-center rounded-[10px] bg-brand"
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

    </header>

      {/* Menu mobile : placé hors de l'en-tête, car l'effet de flou (backdrop-blur)
          de l'en-tête limiterait un élément « fixed » à sa propre hauteur. */}
      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="bg-blueprint fixed inset-0 z-40 overflow-y-auto px-5 pb-10 pt-[88px] text-white lg:hidden"
        >
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-sky/15">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center text-xl font-bold",
                    isActive(pathname, item.href) ? "text-sky" : "text-white",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={profile.cvPath}
            download=""
            className="mt-8 flex min-h-12 items-center justify-center rounded-[10px] bg-brand font-bold"
          >
            Télécharger mon CV
          </a>
        </nav>
      )}
    </>
  );
}
