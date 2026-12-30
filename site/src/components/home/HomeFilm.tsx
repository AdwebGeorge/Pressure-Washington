"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Film, { type FilmHandle } from "../Film";
import Icon from "../Icon";
import { FilmCard, HeroCopy } from "../SceneHero";
import { homeScript } from "@/scene/scripts";

const surfaces = [
  { shot: "siding", key: "house", label: "House" },
  { shot: "roof", key: "roof", label: "Roof" },
  { shot: "drive", key: "driveway", label: "Driveway" },
  { shot: "fence", key: "fence", label: "Fence" },
];
// Everything in the scene that gets washed. The gutters have no button of their own; they come clean with the roof.
const ALL = [...surfaces.map((s) => s.shot), "gutter"];
const groupsOf = (shot: string) => (shot === "roof" ? ["roof", "gutter"] : [shot]);

const stops = [
  { shot: "siding", title: "Siding, from the top down", body: "Cleaner and low pressure lift the algae. Full pressure would only drive water in behind the boards.", href: "/house-washing", link: "House washing" },
  { shot: "roof", title: "Go easy on the roof", body: "Those black streaks are algae living on your shingles. We soak it, give it time to die, and rinse it off gently.", href: "/roof-cleaning", link: "Roof cleaning" },
  { shot: "drive", title: "Now we turn it up", body: "Concrete can take full pressure. Stains get treated first, then the whole drive is washed edge to edge.", href: "/driveway-cleaning", link: "Driveway cleaning" },
  { shot: "fence", title: "That fence isn't gray", body: "It's wood under a layer of weather. Reduced pressure brings the color back without tearing the grain.", href: "/fence-cleaning", link: "Fence cleaning" },
];

export default function HomeFilm() {
  const film = useRef<FilmHandle>(null);
  // What the visitor wants on their quote, and what is clean in the scene. The scene arrives spotless; only Reset makes it dirty.
  const [picked, setPicked] = useState<string[]>([]);
  const [clean, setClean] = useState(ALL);
  const spotless = clean.length === ALL.length;

  const show = (next: string[]) => {
    setClean(next);
    film.current?.setPicked(next);
  };
  const toggle = (shot: string) => {
    const on = !picked.includes(shot);
    setPicked(on ? [...picked, shot] : picked.filter((x) => x !== shot));
    if (!on) return;
    const groups = groupsOf(shot);
    film.current?.rewash(groups);
    show([...new Set([...clean, ...groups])]);
  };
  const reset = () => {
    setPicked([]);
    setClean([]);
    film.current?.soil();
  };

  const chosen = surfaces.filter((s) => picked.includes(s.shot));
  const nouns = chosen.map((s) => s.label.toLowerCase());
  const list = nouns.length > 1 ? `${nouns.slice(0, -1).join(", ")} and ${nouns.at(-1)}` : nouns[0];

  return (
    <Film
      ref={film}
      script={homeScript}
      initialPicked={ALL}
      poster="/scenes/home.jpg"
      label="A Texas house with a grimy front, and a Pressure Washington crew member washing it"
    >
      <HeroCopy title="The Wright way to wash" lead="Algae, rust and years of Houston weather, washed off your house, roof and driveway. You know the price before we start." wash="house" watch />
      {stops.map((s, i) => (
        <FilmCard key={s.shot} shot={s.shot} long first={i === 0} right={i % 2 === 1} title={s.title}>
          <p>{s.body}</p>
          <Link href={s.href} className="text-link mt-3 inline-block">
            {s.link}
          </Link>
        </FilmCard>
      ))}

      <section data-shot="job" className="h-[180svh]">
        <div className="film-card film-card-low">
          <div data-solid>
            <h2 className="h-card lg:text-[2.5rem]">What needs washing?</h2>
            <p className="mt-2" aria-live="polite">
              {spotless ? (
                <>
                  Press each one you need. <span className="max-md:hidden">Press it again to take it off.</span>
                </>
              ) : (
                <>
                  Press one, or <span className="for-mouse">move your mouse over the house.</span>
                  <span className="for-touch">slide a finger on the house.</span>
                </>
              )}
            </p>
            <div className="my-3 grid grid-cols-2 md:my-4 gap-2.5">
              {surfaces.map((s) => (
                <button key={s.shot} type="button" aria-pressed={picked.includes(s.shot)} onClick={() => toggle(s.shot)} className="choice justify-start max-[23rem]:gap-1.5 max-[23rem]:px-2.5">
                  <span className="choice-box">{picked.includes(s.shot) ? <Icon name="check" className="size-5" strokeWidth={3.4} /> : null}</span>
                  {s.label}
                </button>
              ))}
            </div>
            <p className="mb-4 font-semibold text-navy max-md:sr-only" aria-live="polite">
              {list ? `Your ${list}. ${nouns.length > 1 ? "One visit, one price." : "One price."}` : "Nothing picked yet."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={chosen.length ? `/get-your-price?services=${chosen.map((s) => s.key).join(",")}` : "/get-your-price"} className="btn btn-primary max-md:px-4">
                Get my price
              </Link>
              <button type="button" onClick={spotless ? reset : () => show(ALL)} className="btn btn-secondary max-md:px-4">
                <Icon name={spotless ? "redo" : "drop"} className="size-5" strokeWidth={2.6} />
                {spotless ? "Reset the dirt" : "Clean it all"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </Film>
  );
}
