import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import SceneHero from "@/components/SceneHero";
import TrustStrip from "@/components/TrustStrip";
import PropertyTabs from "@/components/commercial/PropertyTabs";
import ScheduleStrip from "@/components/commercial/ScheduleStrip";
import QuoteForm from "@/components/quote/QuoteForm";
import { site } from "@/lib/site";
import { areaServed } from "@/lib/towns";
import { commercialScript } from "@/scene/scripts";

const title = "Commercial Pressure Washing: Fixed-Price Bids | Pressure Washington";
const description =
  "Commercial pressure washing and power washing for storefronts, apartment communities, HOAs, offices and parking areas. Fixed-price bids, insured crews, recurring schedules and one invoice.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/commercial" } };

const points = [
  { icon: "tag", title: "Fixed-price bids", body: "One written figure per visit or per building. It doesn't move after you approve it." },
  { icon: "shield", title: "Insured crews", body: "Every crew carries general liability coverage. Ask and we'll send proof with the bid." },
  { icon: "calendar", title: "Recurring schedules", body: "Monthly or quarterly, set once, done outside your busy hours." },
  { icon: "mail", title: "One invoice", body: "Every property and every visit on a single invoice, the way your office needs it." },
];

const faqs = [
  {
    q: "How do commercial bids work?",
    a: "Tell us what the property is and where. We'll call the same day, and most bids don't need a site visit. Larger or more complex properties get a walkthrough first. Either way you get one fixed price in writing.",
  },
  { q: "Can you work outside business hours?", a: "Yes. We schedule around your tenants and customers, including early mornings and weekends." },
  { q: "Can you send proof of insurance?", a: "Yes. Ask and we'll send it with the bid." },
  { q: "Do you offer recurring contracts?", a: "Yes. Monthly and quarterly schedules are the most common. Each visit is the same fixed price." },
  { q: "Do you handle more than one property?", a: "Yes. One call covers every property, and they all go on one invoice." },
];

export default function Commercial() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Commercial pressure washing",
          serviceType: "Commercial pressure washing",
          description,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed,
        }}
      />
      <SceneHero
        wash="sidewalk"
        script={commercialScript}
        poster="/scenes/commercial.jpg"
        alt="A 3D model of a row of brick shops with a dirty sidewalk"
        crumbs={[{ href: "/commercial", label: "Commercial" }]}
        title="Clean sidewalks before you open"
        lead="Fixed-price commercial pressure washing for storefronts, HOAs, apartments and offices, scheduled around the people who use them."
        cta={{ href: "#bid", label: "Request a bid" }}
      />
      <TrustStrip />

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <h2 className="h-section max-w-[20ch]">Built for the person who manages the property.</h2>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li key={p.title} className="card-top pt-5">
              <Icon name={p.icon} className="size-8 text-navy" strokeWidth={1.6} />
              <p className="mt-3 font-display text-xl font-bold text-navy">{p.title}</p>
              <p className="mt-1.5 text-ink/80">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="px-[var(--gutter)]">
          <h2 className="h-section mb-8">What kind of property?</h2>
          <PropertyTabs />
        </div>
      </section>

      <section className="bg-panel py-20 lg:py-28">
        <div className="px-[var(--gutter)]">
          <h2 className="h-section max-w-[22ch]">Pick a schedule. See the year.</h2>
          <p className="mb-8 mt-3 max-w-[56ch] text-ink/85">Recurring visits are set once and carried out at the same fixed price each time.</p>
          <ScheduleStrip />
        </div>
      </section>

      <section id="bid" className="px-[var(--gutter)] scroll-mt-24 py-20 lg:py-28">
        <h2 className="h-section">Request a bid</h2>
        <p className="mb-10 mt-3 max-w-[56ch] text-ink/85">Three quick questions. We&apos;ll call you today.</p>
        <QuoteForm initialMode="bid" />
      </section>

      <div className="border-t border-line">
        <Faq items={faqs} group="commercial-faq" title="Commercial questions" />
      </div>
      <CtaBand title="One call covers every property" href="#bid" label="Request a bid" />
    </>
  );
}
