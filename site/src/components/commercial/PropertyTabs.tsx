"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "../Icon";

const types = [
  {
    key: "retail",
    label: "Storefronts and retail",
    image: "/images/commercial.jpg",
    alt: "Building frontage with a paved parking area",
    body: "Entries and sidewalks are the first thing a customer sees. We clean them before opening or after closing, on a schedule you set once.",
    items: ["Sidewalks and entries", "Storefront exterior", "Gum and stain treatment", "Dumpster pad"],
  },
  {
    key: "apartments",
    label: "Apartment communities and HOAs",
    image: "/images/commercial-apartments.jpg",
    alt: "Brick and white apartment buildings with landscaped grounds",
    body: "Buildings, breezeways and common areas, scheduled around your tenants and bid per building so your budget is easy to plan.",
    items: ["Building exteriors", "Breezeways and stairwells", "Sidewalks and pool decks", "Dumpster pads and mail areas"],
  },
  {
    key: "office",
    label: "Offices",
    image: "/images/aerial-suburb.jpg",
    alt: "Aerial view of buildings, roads and parking",
    body: "Entrances, walkways and building exteriors, cleaned outside business hours so nobody walks through a wet lobby approach.",
    items: ["Entrances and walkways", "Building exterior", "Parking areas", "Loading areas"],
  },
  {
    key: "restaurant",
    label: "Restaurants",
    image: "/images/patio-concrete.jpg",
    alt: "Outdoor seating area on a concrete patio",
    body: "Patios, entries and drive-through lanes on a recurring schedule. Grease-heavy degreasing work isn't something we take on at the moment.",
    items: ["Patios and entries", "Drive-through lanes", "Sidewalks", "Dumpster pad"],
  },
  {
    key: "parking",
    label: "Parking lots and garages",
    image: "/images/service-areas.jpg",
    alt: "Wide paved street curving through a neighborhood",
    body: "Parking areas, curbs and walkways, bid by area and done in sections so the lot stays open.",
    items: ["Parking areas", "Curbs and walkways", "Stairwells", "Oil spot treatment"],
  },
];

export default function PropertyTabs() {
  const [key, setKey] = useState("retail");
  const t = types.find((x) => x.key === key) ?? types[0];
  return (
    <div>
      <div role="tablist" aria-label="Property type" className="flex gap-2 overflow-x-auto pb-2">
        {types.map((x) => (
          <button
            key={x.key}
            role="tab"
            type="button"
            aria-selected={x.key === key}
            aria-controls="property-panel"
            onClick={() => setKey(x.key)}
            className="choice shrink-0 whitespace-nowrap px-4 text-[0.95rem]"
          >
            {x.label}
          </button>
        ))}
      </div>
      <div id="property-panel" role="tabpanel" className="mt-6 grid border border-line lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[24rem]">
          {types.map((x) => (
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
        <div className="p-6 md:p-10" aria-live="polite">
          <h3 className="h-card">{t.label}</h3>
          <p className="mt-3 text-ink/85">{t.body}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {t.items.map((i) => (
              <li key={i} className="flex items-start gap-2.5 font-semibold text-snow">
                <Icon name="check" className="mt-0.5 size-5 shrink-0" strokeWidth={2.4} />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
