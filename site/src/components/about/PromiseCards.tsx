"use client";

import { useState } from "react";
import Icon from "../Icon";

// Every promise is paired with what happens if we miss it (playbook Ch. 5.2, "accountable").
const promises = [
  { icon: "tag", promise: "Fixed price upfront", detail: "Quoted the same day and confirmed in writing before any crew is scheduled.", miss: "The price we quote is the price you pay. If it's wrong, that's on us, not you." },
  { icon: "shield", promise: "Insured crews", detail: "Every crew carries general liability coverage.", miss: "If something is damaged, tell us and we take care of it." },
  { icon: "calendar", promise: "The day you picked", detail: "A date and an arrival window, confirmed by text and email.", miss: "If we can't make your day, you get a full refund or a new date, whichever you prefer." },
  { icon: "redo", promise: "7-day redo guarantee", detail: "Seven days to look the job over once it's dry.", miss: "If anything isn't right, we redo it free." },
];

export default function PromiseCards() {
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {promises.map((p, i) => {
        const on = open.includes(i);
        return (
          <li key={p.promise}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => toggle(i)}
              className={`flex h-full min-h-[14rem] w-full flex-col border-t-[3px] p-6 text-left transition-colors duration-300 ${on ? "border-accent bg-navy text-white" : "border-snow bg-panel text-snow hover:bg-navy-tint"}`}
            >
              <Icon name={p.icon} className="size-8" strokeWidth={1.6} />
              <span className="mt-4 block font-display text-2xl font-bold">{p.promise}</span>
              <span className={`mt-2 block ${on ? "text-white/90" : "text-ink/80"}`}>
                {on ? (
                  <>
                    <span className="font-semibold">If we miss it: </span>
                    {p.miss}
                  </>
                ) : (
                  p.detail
                )}
              </span>
              <span className="mt-auto flex items-center gap-2 pt-5 text-[0.92rem] font-semibold underline underline-offset-4">
                {on ? "Back to the promise" : "And if we miss it?"}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
