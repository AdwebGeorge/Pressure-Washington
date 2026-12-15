"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";

const options = [
  { key: "house", label: "House" },
  { key: "roof", label: "Roof" },
  { key: "driveway", label: "Driveway" },
  { key: "patio", label: "Patio" },
  { key: "deck", label: "Deck" },
  { key: "fence", label: "Fence" },
  { key: "gutters", label: "Gutters" },
];

// Pick what needs cleaning; the button carries the picks into the quote form.
export default function QuickPicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const href = picked.length ? `/get-your-price?services=${picked.join(",")}` : "/get-your-price";
  const label =
    picked.length === 0 ? "Get your price" : picked.length === 1 ? "Get your price for 1 job" : `Get one price for ${picked.length} jobs`;

  return (
    <div className="mt-10 border-t border-line pt-6">
      <p id="quick-label" className="font-semibold text-snow">
        What needs cleaning?
      </p>
      <div role="group" aria-labelledby="quick-label" className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = picked.includes(o.key);
          return (
            <button key={o.key} type="button" aria-pressed={on} onClick={() => toggle(o.key)} className="choice min-h-11 px-4 py-2 text-[0.95rem]">
              {on ? <Icon name="check" className="size-4" strokeWidth={2.6} /> : null}
              {o.label}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Link href={href} className="btn btn-primary">
          {label}
          <Icon name="arrow" className="size-5" strokeWidth={2} />
        </Link>
        <p className="text-[0.92rem] text-muted">Free, same-day quote. No card needed to ask.</p>
      </div>
    </div>
  );
}
