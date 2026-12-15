"use client";

import { useState } from "react";
import Icon from "../Icon";

// Exclusions come from Ch. 3.6 and need attorney review before launch.
const cases = [
  { q: "Streaks or patches left on the siding", covered: true, a: "That's a job that isn't finished. We come back and redo it free." },
  { q: "A section of the driveway was missed", covered: true, a: "Covered. Send a photo and we'll schedule the redo." },
  { q: "Algae still showing on part of the roof", covered: true, a: "Covered. Send a photo inside the 7 days and we'll schedule the redo." },
  { q: "A rust or oil stain didn't fully lift", covered: false, a: "Some stains are in the surface itself. We tell you before the job when a stain may not fully lift, so this isn't a redo." },
  { q: "Chalky residue on older siding", covered: false, a: "That's oxidation, which is the siding's finish breaking down. Washing reveals it; it doesn't cause it." },
  { q: "Water came in around a window", covered: false, a: "Water getting past a failed window or door seal isn't covered. Tell us about any leaky seals and the crew will work around them." },
  { q: "A brittle screen tore", covered: false, a: "Worn or brittle screens aren't covered. We don't wash screens unless you book them." },
  { q: "Paint that was already loose came off", covered: false, a: "Loose or failing paint isn't covered. Crews take before-photos of every job so there's a record of the condition." },
  { q: "Something was damaged that was fine before", covered: null, a: "That's not a redo, it's a damage claim, and we take care of it. Call us the same day with photos." },
];

export default function CoverageChecker() {
  const [i, setI] = useState<number | null>(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <ul className="grid content-start gap-2">
        {cases.map((c, n) => (
          <li key={c.q}>
            <button
              type="button"
              aria-pressed={i === n}
              onClick={() => setI(n)}
              className={`flex w-full items-center justify-between gap-4 border-2 px-4 py-3 text-left font-semibold transition-colors ${i === n ? "border-snow bg-navy text-white" : "border-line bg-base text-snow hover:border-snow"}`}
            >
              {c.q}
              <Icon name="arrow" className="size-5 shrink-0" strokeWidth={2} />
            </button>
          </li>
        ))}
      </ul>
      <div className="self-start lg:sticky lg:top-28" aria-live="polite">
        {i !== null ? (
          <div className={`border-t-[3px] bg-panel p-6 md:p-8 ${cases[i].covered === false ? "border-accent" : "border-snow"}`}>
            <p className={`flex items-center gap-3 font-display text-3xl font-bold ${cases[i].covered === false ? "text-snow" : "text-snow"}`}>
              <Icon name={cases[i].covered === false ? "x" : cases[i].covered ? "check" : "shield"} className="size-8" strokeWidth={2.2} />
              {cases[i].covered === false ? "Not a redo" : cases[i].covered ? "Free redo" : "We take care of it"}
            </p>
            <p className="mt-2 font-semibold text-snow">{cases[i].q}</p>
            <p className="mt-3 text-ink/85">{cases[i].a}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
