"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Item = { href: string; name: string; blurb: string; image: string };

// Every service set large. Pointing at one brings up its photo.
export default function ServiceIndex({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
      <ul className="border-t-2 border-navy">
        {items.map((s, i) => (
          <li key={s.href} className="border-b border-line">
            <Link href={s.href} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="block py-5 lg:py-4">
              <span className={`block font-display text-[clamp(1.6rem,1rem+2.3vw,2.9rem)] leading-[1.08] text-navy ${i === on ? "lg:text-accent" : ""}`}>{s.name}</span>
              <span className="mt-1 block max-w-[46ch] text-muted">{s.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="sticky top-24 hidden aspect-[4/5] max-h-[calc(100svh-8rem)] w-full self-start overflow-hidden rounded-[4px] lg:block" aria-hidden="true">
        {items.map((s, i) => (
          <Image key={s.href} src={s.image} alt="" fill sizes="40vw" className={`object-cover transition-opacity duration-300 ${i === on ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}
