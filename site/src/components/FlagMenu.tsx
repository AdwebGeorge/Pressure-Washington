import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Jet from "./Jet";

// The phone menu is the flag: thirteen stripes, one link on each, and the crew's mark on the blue.
const stripes = [
  { href: "/house-washing", label: "House washing" },
  { href: "/roof-cleaning", label: "Roof cleaning" },
  { href: "/driveway-cleaning", label: "Driveways" },
  { href: "/patio-cleaning", label: "Patios" },
  { href: "/deck-cleaning", label: "Decks" },
  { href: "/fence-cleaning", label: "Fences" },
  { href: "/gutter-cleaning", label: "Gutters" },
  { href: "/commercial", label: "Commercial" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/guarantee", label: "Guarantee" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

const STAR = "M0-5 1.12-1.55 4.76-1.55 1.82.59 2.94 4.05 0 1.91-2.94 4.05-1.82.59-4.76-1.55-1.12-1.55Z";
// Fifty stars, eleven rows of five and four, placed by percentage so they fill the blue at any size without stretching.
const stars = Array.from({ length: 11 }, (_, row) =>
  Array.from({ length: row % 2 ? 4 : 5 }, (_, n) => [(row % 2 ? 20 : 10) + n * 20, ((row + 0.5) / 11) * 100]),
).flat();

export default function FlagMenu({ open, pathname, onPick }: { open: boolean; pathname: string; onPick: () => void }) {
  return (
    <nav id="mobile-menu" aria-label="Menu" inert={!open} data-open={open || undefined} className="flag-menu xl:hidden">
      <div className="flag-menu-field">
        <Link href="/" onClick={onPick} className="flag-menu-canton" aria-label="Home">
          <svg className="flag-menu-stars" aria-hidden="true">
            {stars.map(([x, y]) => (
              <svg key={`${x} ${y}`} x={`${x}%`} y={`${y}%`} overflow="visible">
                <path d={STAR} />
              </svg>
            ))}
          </svg>
          <span className="relative block">
            <Image src="/brand/mark-white.png" alt="" width={918} height={900} sizes="200px" className="h-auto w-full" />
            <Jet className="flag-menu-jet" />
          </span>
          <span className="font-display text-[1.125rem] leading-tight sm:text-2xl">The Wright way to wash</span>
        </Link>
        <ul className="contents">
          {stripes.map((s, i) => (
            <li key={s.href} style={{ "--i": i } as CSSProperties}>
              <Link href={s.href} onClick={onPick} aria-current={pathname === s.href ? "page" : undefined}>
                {s.label}
                {pathname === s.href ? (
                  <svg viewBox="-5 -5 10 10" className="size-5 shrink-0 fill-current" aria-hidden="true">
                    <path d={STAR} />
                  </svg>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
