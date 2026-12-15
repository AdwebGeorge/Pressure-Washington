"use client";

import { useState } from "react";
import Icon from "../Icon";

const ways = {
  ours: {
    label: "Fixed on the phone",
    steps: [
      { t: "You ask", b: "Call, text or fill in the form. A few answers and maybe a photo." },
      { t: "One price, today", b: "We quote a single fixed price the same day and confirm it in writing." },
      { t: "You pick the day", b: "Your card is saved, and charged only once your crew is confirmed." },
      { t: "The crew arrives", b: "They do the job you were quoted. The price is the one you already have." },
    ],
    end: "You pay what you were quoted.",
    good: true,
  },
  theirs: {
    label: "Priced at the door",
    steps: [
      { t: "You ask", b: "You leave a message and wait for someone to come out." },
      { t: "A visit", b: "You take time off to be home so they can look at the house." },
      { t: "A range", b: "You get a rough figure that depends on what they find on the day." },
      { t: "The day itself", b: "The final number is settled once the work has started." },
    ],
    end: "You find out the price at the end.",
    good: false,
  },
} as const;

export default function FixedVsOnsite() {
  const [key, setKey] = useState<keyof typeof ways>("ours");
  const w = ways[key];
  return (
    <div>
      <div role="radiogroup" aria-label="Compare" className="inline-flex gap-2">
        {(Object.keys(ways) as (keyof typeof ways)[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={k === key} onClick={() => setKey(k)} className="choice px-5">
            {ways[k].label}
          </button>
        ))}
      </div>
      <ol className="mt-8 grid gap-6 md:grid-cols-4" aria-live="polite">
        {w.steps.map((s, i) => (
          <li key={s.t} className={`border-t-2 pt-4 ${w.good ? "border-snow" : "border-line"}`}>
            <span className={`font-display text-4xl font-bold ${w.good ? "text-snow" : "text-muted"}`}>{i + 1}</span>
            <p className="mt-2 font-display text-xl font-bold text-snow">{s.t}</p>
            <p className="mt-1.5 text-ink/80">{s.b}</p>
          </li>
        ))}
      </ol>
      <p className={`mt-8 flex items-center gap-3 border-l-[3px] bg-base p-4 font-display text-xl font-bold ${w.good ? "border-snow text-snow" : "border-accent text-snow"}`}>
        <Icon name={w.good ? "check" : "x"} className="size-6 shrink-0" strokeWidth={2.4} />
        {w.end}
      </p>
    </div>
  );
}
