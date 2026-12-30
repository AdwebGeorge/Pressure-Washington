"use client";

import { useState } from "react";
import Icon from "../Icon";

function statusFor(day: number) {
  if (day === 0)
    return { title: "Job done", body: "You get a completion text with photos. Look everything over once it's dry.", inside: true };
  if (day <= 7)
    return {
      title: `Day ${day}: covered`,
      body: "Reply to the completion text or call us. We acknowledge within one business hour and schedule your free redo within three business days.",
      inside: true,
    };
  return {
    title: `Day ${day}: outside the 7 days`,
    body: "The guarantee window has closed. Still call us: we'd rather hear about it and see what we can do.",
    inside: false,
  };
}

// Slide through the days after a job to see what the guarantee covers on each.
export default function RedoTimeline() {
  const [day, setDay] = useState(3);
  const s = statusFor(day);
  return (
    <div>
      <ol className="grid grid-cols-11 gap-1" aria-hidden="true">
        {Array.from({ length: 11 }, (_, d) => (
          <li key={d}>
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setDay(d)}
              className={`flex h-16 w-full flex-col items-center justify-center transition-colors md:h-20 ${
                d === day ? (d <= 7 ? "bg-accent text-white" : "bg-muted text-white") : d <= 7 ? "bg-navy text-white hover:bg-navy-deep" : "bg-navy-tint text-muted"
              }`}
            >
              <span className={`text-[0.75rem] font-semibold md:text-[0.8rem] ${d === 0 ? "" : "max-[23rem]:hidden"}`}>{d === 0 ? "Job" : "Day"}</span>
              <span className="font-display text-xl font-bold leading-none md:text-2xl">{d === 0 ? "✓" : d}</span>
            </button>
          </li>
        ))}
      </ol>
      <label htmlFor="redo-day" className="mt-6 block font-semibold text-navy">
        Days since your job: {day}
      </label>
      <input id="redo-day" type="range" min={0} max={10} value={day} onChange={(e) => setDay(Number(e.target.value))} className="mt-2 w-full accent-navy" aria-valuetext={s.title} />
      <div className={`mt-6 flex items-start gap-4 border-2 bg-base p-5 ${s.inside ? "border-navy" : "border-accent"}`} aria-live="polite">
        <Icon name={s.inside ? "redo" : "clock"} className="mt-1 size-7 shrink-0 text-navy" />
        <div>
          <p className="font-display text-2xl font-bold text-navy">{s.title}</p>
          <p className="mt-1 max-w-[60ch] text-ink/85">{s.body}</p>
        </div>
      </div>
    </div>
  );
}
