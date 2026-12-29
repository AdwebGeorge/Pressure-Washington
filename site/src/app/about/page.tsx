import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import SceneHero from "@/components/SceneHero";
import TrustStrip from "@/components/TrustStrip";
import Family from "@/components/about/Family";
import Owner from "@/components/about/Owner";
import PromiseCards from "@/components/about/PromiseCards";
import { pageScripts } from "@/scene/scripts";

export const metadata: Metadata = {
  title: "About Pressure Washington",
  description:
    "Pressure Washington is your local pressure washing company: a fixed price upfront, insured crews, and a 7-day redo guarantee on every job.",
  alternates: { canonical: "/about" },
};

const wont = ["A price that changes on the day", "A crew without insurance", "A no-show with no refund", "A job you can't get fixed"];

export default function About() {
  return (
    <>
      <SceneHero
        script={pageScripts.about}
        poster="/scenes/about.jpg"
        alt="A Pressure Washington crew member at a house flying the American flag"
        crumbs={[{ href: "/about", label: "About" }]}
        title="Washing houses like our name is on it"
        lead="Pressure Washington is your local pressure washing company. Every job comes with a fixed price upfront, an insured crew, and a 7-day redo guarantee."
      />
      <Owner />
      <Family />
      <TrustStrip />

      <section className="px-[var(--gutter)] grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-28">
        <div>
          <h2 className="h-section max-w-[14ch]">Four promises, and what happens if we miss one</h2>
          <p className="mt-4 text-ink/85">Anyone can promise. Tap a card to see what we do when we fall short.</p>
        </div>
        <PromiseCards />
      </section>

      <section className="bg-panel">
        <div className="px-[var(--gutter)] grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/images/fence-cleaning.jpg" alt="Wooden fence boards with a climbing vine" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="h-section max-w-[18ch]">What you won&apos;t get from us</h2>
            <p className="mt-4 text-ink/85">
              Hiring someone to wash your house shouldn&apos;t be a gamble. We compete on certainty, not on being the lowest number you can find.
            </p>
            <ul className="mt-6 grid gap-3">
              {wont.map((w) => (
                <li key={w} className="flex items-center gap-3 font-display text-xl font-bold text-navy">
                  <Icon name="x" className="size-6 shrink-0 text-navy" strokeWidth={2.4} />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <p className="max-w-[19em] font-display text-[clamp(1.75rem,1rem+2.8vw,3.5rem)] leading-[1.1] text-navy">
          If anything isn&apos;t right, tell us within 7 days and we&apos;ll redo it free.
        </p>
        <Link href="/guarantee" className="text-link mt-6 inline-block">
          How the guarantee works
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
