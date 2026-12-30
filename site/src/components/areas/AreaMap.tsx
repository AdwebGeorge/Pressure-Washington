"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Film, { type FilmHandle } from "../Film";
import Breadcrumbs from "../Breadcrumbs";
import { towns, townForZip } from "@/lib/towns";
import { townScript } from "@/scene/scripts";

// A model of the launch area. Picking a town, or typing its ZIP, flies there and washes it.
export default function AreaMap() {
  const film = useRef<FilmHandle>(null);
  const [town, setTown] = useState<string | null>(null);
  const [zip, setZip] = useState("");
  const [answer, setAnswer] = useState<"yes" | "no" | "bad" | null>(null);

  const go = (key: string | null) => {
    setTown(key);
    film.current?.setPicked(key ? [key] : []);
    film.current?.setFocus(key);
  };
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) return setAnswer("bad");
    const hit = townForZip(zip);
    setAnswer(hit ? "yes" : "no");
    go(hit?.key ?? null);
  };

  return (
    <Film ref={film} script={townScript} poster="/scenes/service-areas.jpg" label="A model of Pearland, Friendswood, Clear Lake and League City, with a flag in each town">
      <section data-shot="top" className="flex min-h-[var(--stage)] flex-col justify-between gap-0 px-[var(--gutter)] pb-4 pt-4 lg:justify-center lg:py-10">
        <Breadcrumbs items={[{ href: "/service-areas", label: "Service areas" }]} />
        <div data-solid className="w-full max-w-[30rem] rounded-[4px] bg-white p-4 max-lg:shadow-[0_18px_40px_rgba(12,25,48,.22)] lg:p-7 lg:pb-0">
          <h1 className="h-page">Four towns to start</h1>
          <p className="mt-3 max-lg:hidden">We&apos;re washing one corner of Houston first, so crews stay close and turn up on the day you picked.</p>
        </div>
        <div data-solid className="w-full max-w-[30rem] rounded-[4px] bg-white p-4 shadow-[0_18px_40px_rgba(12,25,48,.22)] lg:p-7">
          <p className="mb-3 font-bold text-navy">Press a town to see us wash it.</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Fly to a town">
            {towns.map((t) => (
              <button key={t.key} type="button" aria-pressed={town === t.key} onClick={() => { setAnswer(null); go(town === t.key ? null : t.key); }} className="choice px-2">
                {t.name}
              </button>
            ))}
          </div>
          <form onSubmit={check} className="mt-3 flex gap-2" noValidate>
            <label htmlFor="zip" className="sr-only">Your ZIP code</label>
            <input id="zip" className="field" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="Or type your ZIP" value={zip} onChange={(e) => { setZip(e.target.value.replace(/\D/g, "")); setAnswer(null); }} />
            <button type="submit" className="btn btn-secondary min-h-0">Check</button>
          </form>
          <p className="mt-4 min-h-[3em] text-[1rem]" aria-live="polite">
            {answer === "yes" ? <><strong className="text-navy">Yes, we wash in {zip}.</strong> <Link className="text-link" href="/get-your-price">Get your price</Link></> : null}
            {answer === "no" ? <><strong className="text-navy">We&apos;re not in {zip} yet.</strong> <Link className="text-link" href="/contact">Leave your details</Link> and we&apos;ll tell you when we are.</> : null}
            {answer === "bad" ? "A ZIP code has five digits." : null}
            {!answer ? "Not sure which side of the line you're on? Your ZIP settles it." : null}
          </p>
        </div>
      </section>
    </Film>
  );
}
