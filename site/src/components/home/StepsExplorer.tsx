"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Icon from "../Icon";
import { cardWording } from "@/lib/site";

const steps = [
  {
    title: "Get your price",
    short: "Call, text or send a few photos.",
    body: "Tell us what needs cleaning and roughly how big it is. We quote one fixed price the same day, on the phone or by text. If we need a photo or a look on satellite imagery, we do it while you wait.",
    points: ["Same-day quote", "One fixed price, not a range", "No site visit for most homes"],
    image: "/images/pricing.jpg",
    alt: "Single-story home with a two-car garage and a green lawn",
  },
  {
    title: "Pick your day",
    short: "Choose the date that suits you.",
    body: cardWording,
    points: ["Morning or afternoon arrival window", "Confirmation by text and email", "A reminder the evening before"],
    image: "/images/guarantee.jpg",
    alt: "Single-story home with green siding and a stone front",
  },
  {
    title: "We show up",
    short: "An insured crew, on the day you picked.",
    body: "The crew texts when they're on the way. You don't need to be home: close the windows, move the cars and leave an outdoor tap working. When they're done we send you photos, and you have 7 days to tell us if anything isn't right.",
    points: ["On-the-way text", "Photos when the job's done", "7-day redo guarantee"],
    image: "/images/pressure-washer.jpg",
    alt: "Pressure washer wand and hose on a wooden deck",
  },
];

export default function StepsExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % steps.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + steps.length) % steps.length;
    else return;
    e.preventDefault();
    setActive(n);
    tabs.current[n]?.focus();
  };

  const s = steps[active];
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      <div role="tablist" aria-label="How it works" aria-orientation="vertical" className="border-t-2 border-snow">
        {steps.map((st, i) => {
          const on = i === active;
          return (
            <button
              key={st.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`step-tab-${i}`}
              aria-selected={on}
              aria-controls="step-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group flex w-full items-start gap-5 border-b border-line py-6 text-left transition-colors ${on ? "" : "hover:bg-base"}`}
            >
              <span
                className={`font-display text-[3.25rem] font-bold leading-none tabular-nums transition-colors md:text-[4rem] ${on ? "text-snow" : "text-snow/25 group-hover:text-snow/50"}`}
              >
                {i + 1}
              </span>
              <span className="pt-1.5">
                <span className={`block font-display text-2xl font-bold ${on ? "text-snow" : "text-snow/70"}`}>{st.title}</span>
                <span className="mt-1 block text-ink/75">{st.short}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="bg-base">
        <div className="relative aspect-[16/10] overflow-hidden">
          {steps.map((st, i) => (
            <Image
              key={st.image}
              src={st.image}
              alt={i === active ? st.alt : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <span className="absolute left-0 top-0 bg-navy px-4 py-2 font-semibold text-white">
            Step {active + 1} of 3
          </span>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-ink/90">{s.body}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-3">
            {s.points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-[0.95rem] font-semibold text-snow">
                <Icon name="check" className="mt-0.5 size-5 shrink-0" strokeWidth={2.2} />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            <button type="button" className="choice min-h-10 px-3 text-sm" onClick={() => setActive((active + 2) % 3)} aria-label="Previous step">
              <Icon name="arrow" className="size-4 rotate-180" strokeWidth={2.2} />
            </button>
            <button type="button" className="choice min-h-10 px-3 text-sm" onClick={() => setActive((active + 1) % 3)} aria-label="Next step">
              <Icon name="arrow" className="size-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
