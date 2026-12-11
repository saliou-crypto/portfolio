import { ButtonLink } from "@/components/common/ButtonLink";
import { Crosshair, Glow, MajorGrid } from "@/components/common/Decor";

export default function NotFound() {
  return (
    <section className="bg-blueprint relative isolate flex min-h-[70vh] items-center overflow-hidden text-white">
      <Glow className="-right-40 top-0 size-[700px]" />
      <MajorGrid />
      <Crosshair className="left-[12%] top-[30%]" />
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-10">
        <p className="font-bold text-sky">Erreur 404</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">Cette page n&apos;est pas sur le plan.</h1>
        <p className="mt-4 max-w-lg text-mist">
          La page demandée n&apos;existe pas ou n&apos;est pas encore construite.
        </p>
        <ButtonLink href="/" className="mt-8">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </section>
  );
}
