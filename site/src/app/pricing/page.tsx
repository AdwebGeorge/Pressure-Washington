import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import SceneHero from "@/components/SceneHero";
import TrustStrip from "@/components/TrustStrip";
import FixedVsOnsite from "@/components/pricing/FixedVsOnsite";
import PriceFactors from "@/components/pricing/PriceFactors";
import { services } from "@/lib/services";
import { cardWording } from "@/lib/site";
import { pageScripts } from "@/scene/scripts";

export const metadata: Metadata = {
  title: "Pressure Washing Prices: How Our Fixed Pricing Works | Pressure Washington",
  description:
    "How pressure washing prices are set: stories, size, surface and stains. One fixed price quoted the same day, and nothing that changes it after. See what sets yours.",
  alternates: { canonical: "/pricing" },
};

const never = [
  "How long the job takes the crew",
  "What time of day they arrive",
  "How dirty it turns out to be",
  "Weather that moves the date",
  "Which crew does the work",
];

const faqs = [
  {
    q: "How much does pressure washing cost?",
    a: "It depends on what's being cleaned and how big it is. A house wash is set by stories and living area, a driveway by how many cars it fits, a roof by height and type. Give us those answers and we'll quote one fixed price the same day.",
  },
  {
    q: "How much does it cost to pressure wash a house?",
    a: "Two things set it: the number of stories and the living area. Most homes are priced on the phone in a couple of minutes. Three-story homes and homes over 4,000 sq ft get a quick photo check first.",
  },
  {
    q: "Why don't you list prices on the site?",
    a: "Because a list can only show ranges, and a range isn't a price. We'd rather take two minutes to give you the exact figure for your home.",
  },
  { q: "Is the quote free?", a: "Yes. Asking for a price costs nothing and commits you to nothing." },
  {
    q: "Will the price change when the crew arrives?",
    a: "No. The price we quote is the price you pay. If you want more work added on the day, we send you a separate quote for it.",
  },
  { q: "When do I pay?", a: cardWording },
];

export default function Pricing() {
  return (
    <>
      <SceneHero
        wash="driveway"
        script={pageScripts.pricing}
        poster="/scenes/pricing.jpg"
        alt="A 3D model of a house and its driveway, waiting to be washed"
        crumbs={[{ href: "/pricing", label: "How pricing works" }]}
        title="One price, and it stays put"
        lead="Pressure washing prices here are a single figure, given the same day you ask. This is what sets yours, and what never changes it afterwards."
      />
      <TrustStrip />

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <PriceFactors services={services.map((s) => ({ slug: s.slug, name: s.name, formKey: s.formKey, scope: s.scope }))} />
      </section>

      <section className="bg-panel py-20 lg:py-28">
        <div className="px-[var(--gutter)] grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="h-section max-w-[16ch]">What never changes the price.</h2>
            <p className="mt-4 max-w-[46ch] text-ink/85">
              Once you have your price, it&apos;s fixed. None of these move it by a dollar.
            </p>
          </div>
          <ul className="border-t-2 border-navy">
            {never.map((n) => (
              <li key={n} className="flex items-center gap-4 border-b border-line py-4 font-display text-xl font-bold text-navy">
                <Icon name="x" className="size-6 shrink-0 text-navy" strokeWidth={2.4} />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <h2 className="h-section mb-8 max-w-[22ch]">Two ways to price a wash.</h2>
        <FixedVsOnsite />
      </section>

      <section className="border-t border-line">
        <div className="px-[var(--gutter)] grid gap-8 py-16 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <Icon name="shield" className="size-16 text-navy" strokeWidth={1.3} />
          <div>
            <h2 className="h-card">Paying for your job</h2>
            <p className="mt-2 max-w-[70ch] text-ink/85">{cardWording}</p>
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <Faq items={faqs} group="pricing-faq" title="Pricing questions" />
      </div>
      <CtaBand title="Get your exact price today" />
    </>
  );
}
