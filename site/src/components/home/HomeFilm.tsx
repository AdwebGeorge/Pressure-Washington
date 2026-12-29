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
const START = ["siding", "drive"];

const stops = [
  { shot: "siding", title: "Siding, from the top down", body: "Cleaner and low pressure lift the algae. Full pressure would only drive water in behind the boards.", href: "/house-washing", link: "House washing" },
  { shot: "roof", title: "Go easy on the roof", body: "Those black streaks are algae living on your shingles. We soak it, give it time to die, and rinse it off gently.", href: "/roof-cleaning", link: "Roof cleaning" },
  { shot: "drive", title: "Now we turn it up", body: "Concrete can take full pressure. Stains get treated first, then the whole drive is washed edge to edge.", href: "/driveway-cleaning", link: "Driveway cleaning" },
  { shot: "fence", title: "That fence isn't gray", body: "It's wood under a layer of weather. Reduced pressure brings the color back without tearing the grain.", href: "/fence-cleaning", link: "Fence cleaning" },
];

export default function HomeFilm() {
  const film = useRef<FilmHandle>(null);
  const [picked, setPicked] = useState<string[]>(START);
  const toggle = (shot: string) => {
    const next = picked.includes(shot) ? picked.filter((x) => x !== shot) : [...picked, shot];
    setPicked(next);
    film.current?.setPicked(next);
  };

  const chosen = surfaces.filter((s) => picked.includes(s.shot));
  const nouns = chosen.map((s) => s.label.toLowerCase());
  const list = nouns.length > 1 ? `${nouns.slice(0, -1).join(", ")} and ${nouns.at(-1)}` : nouns[0];

  return (
    <Film
      ref={film}
      script={homeScript}
      initialPicked={START}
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
        <div className="film-card">
          <div data-solid>
            <h2 className="h-card lg:text-[2.5rem]">What needs washing?</h2>
            <p className="mt-2">Press each one you need. Press it again to take it off.</p>
            <div className="my-4 grid grid-cols-2 gap-2.5">
              {surfaces.map((s) => (
                <button key={s.shot} type="button" aria-pressed={picked.includes(s.shot)} onClick={() => toggle(s.shot)} className="choice justify-start">
                  <span className="choice-box">{picked.includes(s.shot) ? <Icon name="check" className="size-5" strokeWidth={3.4} /> : null}</span>
                  {s.label}
                </button>
              ))}
            </div>
            <p className="mb-4 font-semibold text-navy" aria-live="polite">
              {list ? `Your ${list}. ${nouns.length > 1 ? "One visit, one price." : "One price."}` : "Nothing picked yet."}
            </p>
            <Link href={chosen.length ? `/get-your-price?services=${chosen.map((s) => s.key).join(",")}` : "/get-your-price"} className="btn btn-primary">
              Get my price
            </Link>
          </div>
        </div>
      </section>
    </Film>
  );
}
