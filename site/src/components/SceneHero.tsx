import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import Film from "./Film";
import FilmTry from "./FilmTry";
import type { FilmScript } from "@/scene/scripts";
import { site, telHref } from "@/lib/site";

type HeroProps = {
  crumbs?: { href: string; label: string }[];
  title: string;
  lead: string;
  cta?: { href: string; label: string } | null;
  /** What a visitor can wash by hand here: "house", "driveway". */
  wash?: string;
};

// The first screen of a film. `children` on SceneHero are the shots that follow it.
export default function SceneHero({
  script,
  poster,
  alt,
  children,
  ...hero
}: HeroProps & { script: FilmScript; poster: string; alt: string; children?: ReactNode }) {
  return (
    <Film script={script} poster={poster} label={alt}>
      <HeroCopy {...hero} panel={script.panel} watch={Boolean(children)} />
      {children}
    </Film>
  );
}

export function HeroCopy({ crumbs, title, lead, cta = { href: "/get-your-price", label: "Get your price" }, wash, panel = false, watch = false }: HeroProps & { panel?: boolean; watch?: boolean }) {
  return (
    <section data-shot="top" className={`film-hero ${panel ? "film-hero-panel" : ""}`}>
      <div>
      {crumbs ? <Breadcrumbs items={crumbs} /> : null}
      <h1 className="h-hero">{title}</h1>
      <p className="lede">{lead}</p>
      <div className="film-cta">
        {cta ? (
          <Link href={cta.href} className={`btn btn-primary ${cta.href === "/get-your-price" ? "hero-cta" : ""}`}>
            {cta.label}
          </Link>
        ) : null}
        <a href={telHref} className="hidden font-bold underline underline-offset-4 md:inline">
          Call {site.phone.display}
        </a>
      </div>
      </div>
      <FilmTry wash={wash} watch={watch} />
    </section>
  );
}

// A card that stays put while its part of the job plays out behind it.
export function FilmCard({ shot, right = false, long = false, first = false, title, children }: { shot: string; right?: boolean; long?: boolean; first?: boolean; title: string; children: ReactNode }) {
  return (
    <section data-shot={shot} id={long ? shot : undefined} className={long ? "film-stop" : "film-step"}>
      <div className={`film-card ${right ? "film-card-right" : ""}`}>
        <div data-solid>
          <h2 className="h-card lg:text-[2.5rem]">{title}</h2>
          <div className="mt-2.5 lg:mt-3">{children}</div>
          {first ? <p className="mt-4 font-bold text-navy">Keep scrolling down to see us work.</p> : null}
          <div className="film-gauge" aria-hidden="true">
            <i data-gauge />
          </div>
        </div>
      </div>
    </section>
  );
}
