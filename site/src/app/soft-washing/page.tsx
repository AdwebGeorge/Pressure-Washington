import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import TrustStrip from "@/components/TrustStrip";
import PressureDial from "@/components/soft/PressureDial";
import { site } from "@/lib/site";

const title = "Soft Washing: Fixed Price, Insured Crews | Pressure Washington";
const description =
  "Soft washing cleans siding and roofs with low pressure and a cleaning solution instead of a blast of water. See how soft wash compares with pressure washing, and get a fixed price today.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/soft-washing" } };

const compare = [
  { row: "Pressure", soft: "Low, close to a garden hose", pressure: "High" },
  { row: "What does the cleaning", soft: "A cleaning solution, given time to work", pressure: "The force of the water" },
  { row: "Used on", soft: "Siding, brick, stucco, painted wood, roofs", pressure: "Concrete driveways, walkways and sidewalks" },
  { row: "Algae and mildew", soft: "Killed, so it comes back slower", pressure: "Blasted off the surface" },
  { row: "Risk to the surface", soft: "Low", pressure: "Damage if used on the wrong surface" },
];

const faqs = [
  {
    q: "What's the difference between soft wash and pressure wash?",
    a: "A soft wash uses low pressure and a cleaning solution that's given time to work. A pressure wash uses the force of the water. Soft washing is for surfaces that high pressure would damage, like siding and roofs; pressure washing is for hard surfaces like concrete.",
  },
  {
    q: "Is soft washing safe for plants?",
    a: "Crews wet down your plants before and after, and cover the sensitive ones.",
  },
  {
    q: "Does soft washing work as well as pressure washing?",
    a: "On siding and roofs it works better. Pressure removes what it can reach; a soft wash kills the algae and mildew, so the surface stays clean longer.",
  },
  {
    q: "How much does soft washing cost?",
    a: "Soft washing isn't priced on its own. It's how we do house washing and roof cleaning, and those are priced by stories and size. We quote a fixed price the same day.",
  },
];

export default function SoftWashing() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Soft washing",
          serviceType: "Soft washing",
          description,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: { "@type": "State", name: "Texas" },
        }}
      />
      <PageHero
        crumbs={[{ href: "/soft-washing", label: "Soft washing" }]}
        title="Soft washing: low pressure, the right cleaner, guaranteed."
        lead="A soft wash cleans siding and roofs with a cleaning solution instead of a blast of water. It's how we wash every house and every roof, and why your siding and shingles come out clean, not damaged."
        image="/images/soft-washing.jpg"
        imageAlt="Single-story home with blue siding and a dark shingle roof"
        wash
        seed={29}
      />
      <TrustStrip />

      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-28">
        <div>
          <h2 className="h-section">What soft washing is</h2>
          <p className="mt-5 text-ink/85">
            Soft washing is a cleaning method, not a separate service. A crew applies a cleaning solution at low pressure, gives it time to break down algae, mildew and dirt, then rinses it all away.
          </p>
          <p className="mt-4 text-ink/85">
            It&apos;s gentler than pressure washing and, on siding and roofs, it works better: the solution kills what&apos;s growing instead of just knocking off what the water can reach.
          </p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3">
          {[
            { t: "Apply", b: "Cleaning solution at low pressure, matched to the surface." },
            { t: "Dwell", b: "It sits long enough to break down algae, mildew and dirt." },
            { t: "Rinse", b: "A low-pressure rinse carries everything away." },
          ].map((s, i) => (
            <li key={s.t} className="border-t-2 border-snow pt-4">
              <span className="font-display text-5xl font-bold text-snow">{i + 1}</span>
              <p className="mt-2 font-display text-2xl font-bold text-snow">{s.t}</p>
              <p className="mt-1.5 text-ink/80">{s.b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="wrap">
          <PressureDial />
        </div>
      </section>

      <section className="bg-panel py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-section max-w-[22ch]">Soft wash vs pressure wash</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-snow">
                  <th className="w-1/4 py-3 pr-4 text-[0.95rem] font-semibold text-muted" scope="col">
                    <span className="sr-only">Compare</span>
                  </th>
                  <th className="py-3 pr-4 font-display text-2xl font-bold text-snow" scope="col">
                    Soft wash
                  </th>
                  <th className="py-3 font-display text-2xl font-bold text-snow" scope="col">
                    Pressure wash
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.row} className="border-b border-line transition-colors hover:bg-base">
                    <th scope="row" className="py-4 pr-4 font-semibold text-snow">
                      {c.row}
                    </th>
                    <td className="py-4 pr-4">{c.soft}</td>
                    <td className="py-4">{c.pressure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section">Where we use it</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { href: "/house-washing", name: "House washing", body: "Every exterior wall, eaves and soffits, soft washed.", image: "/images/house-washing.jpg", alt: "Two-story home with light siding" },
            { href: "/roof-cleaning", name: "Roof cleaning", body: "Black streaks and algae off, granules left on.", image: "/images/roof-cleaning.jpg", alt: "Roof being soft washed" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="zoom-img group grid overflow-hidden border border-line sm:grid-cols-[1fr_1.1fr]">
              <span className="relative block aspect-[4/3] overflow-hidden sm:aspect-auto">
                <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
              </span>
              <span className="flex flex-col justify-center p-6">
                <span className="flex items-center gap-2 font-display text-2xl font-bold text-snow group-hover:text-snow">
                  {c.name} <Icon name="arrow" className="size-5" strokeWidth={2} />
                </span>
                <span className="mt-2 text-ink/80">{c.body}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="border-t border-line">
        <Faq items={faqs} group="soft-faq" title="Soft washing: questions" />
      </div>
      <CtaBand title="Get your soft wash price today." />
    </>
  );
}
