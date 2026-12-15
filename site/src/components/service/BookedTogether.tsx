"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";

type Item = { slug: string; name: string; formKey: string; image: string; blurb: string };

// Add related services to the same visit; the link carries all of them into the form.
export default function BookedTogether({ base, items }: { base: { name: string; formKey: string }; items: Item[] }) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const keys = [base.formKey, ...items.filter((i) => picked.includes(i.formKey)).map((i) => i.formKey)];
  const names = [base.name, ...items.filter((i) => picked.includes(i.formKey)).map((i) => i.name)];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="h-section">Often booked together</h2>
          <p className="mt-3 max-w-[52ch] text-ink/85">Add them to the same visit. One crew, one day, one fixed price for all of it.</p>
        </div>
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {items.map((i) => {
          const on = picked.includes(i.formKey);
          return (
            <li key={i.slug} className={`flex flex-col border-2 bg-base transition-colors ${on ? "border-snow" : "border-line"}`}>
              <button type="button" aria-pressed={on} onClick={() => toggle(i.formKey)} className="group flex flex-1 flex-col text-left">
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <Image src={i.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  <span
                    className={`absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border-2 ${on ? "border-snow bg-navy text-white" : "border-white bg-base text-snow"}`}
                  >
                    <Icon name={on ? "check" : "x"} className={`size-5 ${on ? "" : "rotate-45"}`} strokeWidth={2.4} />
                  </span>
                </span>
                <span className="block p-5">
                  <span className="block font-display text-xl font-bold text-snow">{on ? `${i.name} added` : `Add ${i.name.toLowerCase()}`}</span>
                  <span className="mt-1 block text-[0.95rem] text-ink/75">{i.blurb}</span>
                </span>
              </button>
              <Link href={`/${i.slug}`} className="text-link mx-5 mb-5 text-[0.9rem]">
                About {i.name.toLowerCase()}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-col items-start gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-snow" aria-live="polite">
          {names.join(" + ")}
        </p>
        <Link href={`/get-your-price?services=${keys.join(",")}`} className="btn btn-primary">
          {keys.length > 1 ? `Get one price for ${keys.length} jobs` : "Get your price"}
          <Icon name="arrow" className="size-5" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}
