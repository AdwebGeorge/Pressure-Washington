"use client";

import { useState } from "react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const plans = [
  { key: "once", label: "One-time", visits: [3], note: "One visit, one fixed-price bid. Good for a turnover, an inspection or a first clean before a recurring schedule." },
  { key: "quarterly", label: "Quarterly", visits: [0, 3, 6, 9], note: "Four visits a year. Enough for most offices, HOAs and apartment communities." },
  { key: "monthly", label: "Monthly", visits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], note: "Twelve visits a year for entries, sidewalks and dumpster pads that see heavy use." },
];

// Shows what a year looks like on each schedule.
export default function ScheduleStrip() {
  const [key, setKey] = useState("quarterly");
  const plan = plans.find((p) => p.key === key) ?? plans[1];
  return (
    <div>
      <div role="radiogroup" aria-label="Schedule" className="flex flex-wrap gap-2">
        {plans.map((p) => (
          <button key={p.key} type="button" role="radio" aria-checked={p.key === key} onClick={() => setKey(p.key)} className="choice px-5">
            {p.label}
          </button>
        ))}
      </div>
      <ol className="mt-8 grid grid-cols-6 gap-1.5 md:grid-cols-12" aria-label={`${plan.visits.length} visits a year`}>
        {months.map((m, i) => {
          const on = plan.visits.includes(i);
          return (
            <li key={m} className={`flex h-20 flex-col justify-between p-2 transition-colors duration-300 ${on ? "bg-navy text-white" : "bg-base text-muted"}`}>
              <span className="text-[0.82rem] font-semibold">{m}</span>
              <span className={`font-display text-[0.8rem] font-bold sm:text-lg leading-none ${on ? "" : "opacity-0"}`}>Visit</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 max-w-[60ch] text-ink/85" aria-live="polite">
        <span className="font-display text-2xl font-bold text-navy">
          {plan.visits.length} {plan.visits.length === 1 ? "visit" : "visits"} a year.{" "}
        </span>
        {plan.note}
      </p>
    </div>
  );
}
