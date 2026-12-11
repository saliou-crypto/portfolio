"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

/** Positions des domaines autour du centre (repère 520 × 440). */
const CENTER = { x: 260, y: 220 };
const points = [
  { x: 260, y: 50 },
  { x: 404, y: 114 },
  { x: 440, y: 258 },
  { x: 340, y: 373 },
  { x: 180, y: 373 },
  { x: 80, y: 258 },
  { x: 116, y: 114 },
];

/**
 * Schéma « Conception de solutions » animé :
 * - les branches se tracent au chargement ;
 * - des impulsions circulent du centre vers chaque domaine, et parfois en retour ;
 * - le centre « respire » et les domaines flottent légèrement ;
 * - au survol d'un domaine, sa branche s'illumine.
 * Tout s'arrête si l'utilisateur a choisi de réduire les animations.
 */
type Photo = { square: string; alt: string };

export function DomainDiagram({ domains, photo }: { domains: string[]; photo?: Photo }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      {/* Mobile : version simplifiée en carte */}
      <div className="rounded-2xl border border-sky/35 bg-brand/10 p-[18px] sm:hidden">
        <div className="flex items-center gap-4 border-b border-dashed border-sky/40 pb-4">
          {photo && (
            <span className="relative flex-none">
              <span aria-hidden="true" className="absolute -inset-1 rounded-full border-2 border-sky/60 motion-safe:animate-ping" />
              <Image src={photo.square} alt={photo.alt} width={64} height={64} className="relative size-16 rounded-full object-cover ring-2 ring-brand" />
            </span>
          )}
          <p className="font-extrabold">Conception de solutions</p>
        </div>
        <ul className="mt-3.5 flex flex-wrap gap-2">
          {domains.map((d) => (
            <li key={d} className="rounded-full border border-[#3e6bb0] bg-navy-soft px-3 py-1.5 text-[13px] font-bold">
              {d}
            </li>
          ))}
        </ul>
      </div>

      <figure className="relative mx-auto hidden aspect-[520/440] w-full max-w-[520px] sm:block">
        <figcaption className="sr-only">
          Schéma : la conception de solutions au centre de mes domaines — {domains.join(", ")}.
        </figcaption>

        <svg viewBox="0 0 520 440" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="pulse-glow">
              <stop offset="0%" stopColor="#bfdbfe" />
              <stop offset="45%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Halo et orbite autour du centre */}
          <circle cx={CENTER.x} cy={CENTER.y} r="150" fill="#2563EB" fillOpacity=".1" />
          <motion.circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="96"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity=".35"
            strokeDasharray="4 6"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 60, ease: "linear", repeat: Infinity }}
          />

          {/* Branches */}
          {points.map((p, i) => (
            <motion.line
              key={`l${i}`}
              x1={CENTER.x}
              y1={CENTER.y}
              x2={p.x}
              y2={p.y}
              stroke="#60A5FA"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{
                pathLength: 1,
                strokeOpacity: active === null ? 0.7 : active === i ? 1 : 0.25,
                strokeWidth: active === i ? 2.5 : 1.5,
              }}
              transition={{
                pathLength: { duration: 1.1, delay: 0.2 + i * 0.08, ease: "easeOut" },
                default: { duration: 0.25 },
              }}
            />
          ))}

          {/* Impulsions qui voyagent le long des branches */}
          {!reduce &&
            points.map((p, i) => {
              const outbound = i % 3 !== 1; // certaines remontent vers le centre
              const from = outbound ? CENTER : p;
              const to = outbound ? p : CENTER;
              return (
                <motion.circle
                  key={`p${i}`}
                  r={active === i ? 6 : 4.5}
                  fill="url(#pulse-glow)"
                  initial={{ cx: from.x, cy: from.y, opacity: 0 }}
                  animate={{ cx: [from.x, to.x], cy: [from.y, to.y], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 2.2,
                    times: [0, 1],
                    opacity: { duration: 2.2, times: [0, 0.15, 0.8, 1], repeat: Infinity, repeatDelay: 1.4 + (i % 4) * 0.5, delay: 1.4 + i * 0.45 },
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 1.4 + (i % 4) * 0.5,
                    delay: 1.4 + i * 0.45,
                  }}
                />
              );
            })}

          {/* Points d'ancrage des domaines */}
          {points.map((p, i) => (
            <motion.circle
              key={`d${i}`}
              cx={p.x}
              cy={p.y}
              fill="#60A5FA"
              animate={{ r: active === i ? 5 : 3 }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </svg>

        {/* Centre */}
        <div className="absolute left-1/2 top-1/2 aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2">
          {!reduce && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-sky/60"
                animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-sky/60"
                animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 1.3 }}
              />
            </>
          )}
          <motion.div
            className="relative size-full overflow-hidden rounded-full bg-brand shadow-[0_0_0_6px_#2563EB,0_0_0_12px_rgba(37,99,235,.25),0_16px_40px_rgba(0,0,0,.4)]"
            animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {photo ? (
              <Image src={photo.square} alt={photo.alt} fill sizes="160px" priority className="object-cover" />
            ) : (
              <span className="flex size-full items-center justify-center px-2 text-center text-[clamp(11px,2.6vw,15px)] font-extrabold leading-tight text-white">
                Conception
                <br />
                de solutions
              </span>
            )}
          </motion.div>
          {photo && (
            <span className="absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-3 py-1 text-[clamp(10px,2.2vw,12px)] font-extrabold text-white shadow-[0_6px_18px_rgba(37,99,235,.45)]">
              Conception de solutions
            </span>
          )}
        </div>

        {/* Domaines */}
        {domains.slice(0, points.length).map((domain, i) => (
          <div
            key={domain}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(points[i].x / 520) * 100}%`, top: `${(points[i].y / 440) * 100}%` }}
          >
            <motion.span
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              aria-hidden="true"
              className={`block cursor-default whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[clamp(11px,2.4vw,13px)] font-bold text-white transition-colors ${
                active === i
                  ? "border-sky bg-brand shadow-[0_0_24px_rgba(96,165,250,.55)]"
                  : "border-[#3e6bb0] bg-navy-soft"
              }`}
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4 + (i % 3) * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
            >
              {domain}
            </motion.span>
          </div>
        ))}
      </figure>
    </>
  );
}
