"use client";

import Image from "next/image";
import { useState } from "react";
import type { Credit } from "@/lib/credits";

export default function CreditsGrid({ credits }: { credits: Credit[] }) {
  const [onlyBy, setOnlyBy] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const list = onlyBy ? credits.filter((c) => c.attributionRequired) : credits;
  return (
    <div>
      <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!onlyBy} onClick={() => setOnlyBy(false)} className="choice text-[0.95rem]">
          All photos ({credits.length})
        </button>
        <button type="button" aria-pressed={onlyBy} onClick={() => setOnlyBy(true)} className="choice text-[0.95rem]">
          Credit required ({credits.filter((c) => c.attributionRequired).length})
        </button>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const on = open === c.file;
          return (
            <li key={c.file} className="card-top bg-panel">
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : c.file)} className="zoom-img block w-full text-left">
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image src={c.file} alt={c.title} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                </span>
                <span className="block p-4">
                  <span className="block font-semibold text-snow">{c.title}</span>
                  <span className="block text-[0.9rem] text-muted">
                    {c.creator} · {c.license}
                  </span>
                </span>
              </button>
              {on ? (
                <p className="border-t border-line p-4 text-[0.9rem]">
                  <a href={c.sourceUrl} className="underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                    Source ({c.source})
                  </a>{" "}
                  ·{" "}
                  <a href={c.licenseUrl} className="underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                    License
                  </a>
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
