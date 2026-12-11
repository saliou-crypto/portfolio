"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const TYPE_MS = 95; // vitesse d'écriture
const ERASE_MS = 45; // vitesse d'effacement
const HOLD_MS = 2600; // pause une fois le nom écrit
const EMPTY_MS = 450; // pause une fois le nom effacé

/**
 * Nom animé façon machine à écrire : il s'écrit, reste affiché, s'efface, puis recommence.
 * - Le nom complet reste lisible par les moteurs de recherche (rendu côté serveur) et les lecteurs d'écran (aria-label du titre).
 * - La place du nom est réservée : la mise en page ne bouge pas pendant l'animation.
 * - Si l'utilisateur a choisi de réduire les animations, le nom est affiché fixe.
 */
export function TypewriterName({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(text.length);
  const [phase, setPhase] = useState<"hold" | "erase" | "empty" | "type">("hold");

  useEffect(() => {
    if (reduce) return;
    let delay: number;
    let next: () => void;

    if (phase === "hold") {
      delay = HOLD_MS;
      next = () => setPhase("erase");
    } else if (phase === "erase") {
      delay = ERASE_MS;
      next = () => (count > 0 ? setCount(count - 1) : setPhase("empty"));
    } else if (phase === "empty") {
      delay = EMPTY_MS;
      next = () => setPhase("type");
    } else {
      // Petites variations pour un rendu plus naturel
      delay = TYPE_MS + ((count * 37) % 40);
      next = () => (count < text.length ? setCount(count + 1) : setPhase("hold"));
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [phase, count, reduce, text.length]);

  const shown = reduce ? text : text.slice(0, count);

  return (
    // Le nom n'apparaît qu'une fois dans le texte de la page (bon pour le SEO) :
    // la place du nom complet est réservée par un pseudo-élément invisible.
    <span
      data-text={text}
      className="relative inline-grid before:invisible before:col-start-1 before:row-start-1 before:content-[attr(data-text)]"
    >
      <span className="col-start-1 row-start-1">
        {shown}
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-[0.06em] rounded-sm bg-sky align-baseline motion-safe:animate-[caret_1s_steps(1)_infinite]"
        />
      </span>
    </span>
  );
}
