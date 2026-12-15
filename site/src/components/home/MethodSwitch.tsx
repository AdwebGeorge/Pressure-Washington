"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const surfaces = [
  {
    key: "siding",
    label: "Siding",
    method: "Soft wash",
    level: 1,
    body: "Low pressure and a cleaning solution matched to vinyl, brick, stucco or Hardie. Nothing gets forced behind the siding.",
    image: "/images/house-washing.jpg",
    alt: "Two-story home with light siding",
    href: "/house-washing",
  },
  {
    key: "roof",
    label: "Roof",
    method: "Soft wash only",
    level: 1,
    body: "High pressure strips shingle granules. Roofs get a cleaning solution at low pressure that kills the algae causing the streaks.",
    image: "/images/soft-washing.jpg",
    alt: "Home with a dark shingle roof",
    href: "/roof-cleaning",
  },
  {
    key: "wood",
    label: "Deck and fence",
    method: "Reduced pressure",
    level: 2,
    body: "Wood is soft. Crews follow the grain at reduced pressure so boards aren't furred or marked.",
    image: "/images/deck-boards.jpg",
    alt: "Weathered wooden deck boards",
    href: "/deck-cleaning",
  },
  {
    key: "pavers",
    label: "Pavers",
    method: "Reduced pressure",
    level: 2,
    body: "Pavers and natural stone are cleaned at reduced pressure, which keeps soft stone intact and less joint sand washes out.",
    image: "/images/patio-cleaning.jpg",
    alt: "Pool with a paver deck",
    href: "/patio-cleaning",
  },
  {
    key: "concrete",
    label: "Concrete",
    method: "Full pressure",
    level: 3,
    body: "Driveways, walkways and sidewalks can take it. Stains are pre-treated, then the whole surface is pressure washed.",
    image: "/images/driveway-cleaning.jpg",
    alt: "Wide concrete driveway in front of a garage",
    href: "/driveway-cleaning",
  },
];

export default function MethodSwitch() {
  const [key, setKey] = useState("siding");
  const s = surfaces.find((x) => x.key === key) ?? surfaces[0];
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden">
        {surfaces.map((x) => (
          <Image
            key={x.key}
            src={x.image}
            alt={x.key === key ? x.alt : ""}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={`object-cover transition-opacity duration-500 ${x.key === key ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="flex flex-col justify-center">
        <h2 className="h-section">The right pressure for every surface.</h2>
        <p className="mt-4 text-ink/85">
          Most damage from pressure washing comes from using one setting on everything. Pick a surface to see how we clean it.
        </p>
        <div role="radiogroup" aria-label="Surface" className="mt-6 flex flex-wrap gap-2">
          {surfaces.map((x) => (
            <button
              key={x.key}
              type="button"
              role="radio"
              aria-checked={x.key === key}
              onClick={() => setKey(x.key)}
              className="choice min-h-11 px-4 py-2 text-[0.95rem]"
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-6 border-l-[3px] border-snow bg-base p-5" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-2xl font-bold text-snow">{s.method}</p>
            <span className="flex items-end gap-1" aria-label={`Pressure level ${s.level} of 3`}>
              {[1, 2, 3].map((n) => (
                <span key={n} className={`w-2.5 ${n <= s.level ? (s.level === 3 ? "bg-accent" : "bg-navy") : "bg-navy-tint"}`} style={{ height: `${n * 0.55 + 0.4}rem` }} />
              ))}
            </span>
          </div>
          <p className="mt-2 text-ink/85">{s.body}</p>
          <Link href={s.href} className="text-link mt-3 inline-block text-[0.95rem]">
            More on {s.label.toLowerCase()} cleaning
          </Link>
        </div>
        <Link href="/soft-washing" className="text-link mt-6 self-start">
          Soft washing vs pressure washing, explained
        </Link>
      </div>
    </div>
  );
}
