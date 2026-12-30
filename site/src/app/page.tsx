import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import TrustStrip from "@/components/TrustStrip";
import Owner from "@/components/about/Owner";
import HomeFilm from "@/components/home/HomeFilm";
import ServiceIndex from "@/components/home/ServiceIndex";
import { navServices } from "@/lib/services";
import { cardWording } from "@/lib/site";

export const metadata: Metadata = {
  title: "Southeast Houston Pressure Washing | Pressure Washington",
  description:
    "House, roof and driveway washing in Pearland, Friendswood, League City and Clear Lake. One fixed price the same day, and a free redo within 7 days.",
  alternates: { canonical: "/" },
};

const steps = [
  { title: "Tell us what's dirty", body: "Use the form, call, or text a few photos. We quote one fixed price the same day, and most homes don't need a site visit." },
  { title: "Pick your day", body: cardWording },
  { title: "Come home to it clean", body: "The crew texts when they're on the way, and you don't need to be there. We send photos when they're done, and you have 7 days to tell us if anything isn't right." },
];

const commercial = { href: "/commercial", name: "Commercial", blurb: "Storefronts, apartment communities, HOAs and parking areas.", image: "/images/commercial.jpg" };

const faqs = [
  {
    q: "What's the difference between power washing and pressure washing?",
    a: "Most people use the two for the same thing: cleaning with pressurized water, sometimes called pressure cleaning. Some companies say power washing when the water is heated. What matters more is how much pressure goes on each surface: we soft wash siding and roofs at low pressure and save full pressure for concrete.",
  },
  {
    q: "How do you set the price?",
    a: "From a few answers: what needs cleaning, how many stories, and roughly how big it is. We quote one fixed price the same day, and it doesn't change when the crew arrives.",
  },
  {
    q: "Do I need to be home?",
    a: "No. Close your windows, move cars off the driveway, put away patio items and leave an outdoor tap working. The crew texts when they're on the way and we send photos when they're done.",
  },
  { q: "Where does the water come from?", a: "The crew uses your outdoor tap. The quote form asks whether you have a working one." },
  { q: "Are your crews insured?", a: "Yes. Every crew carries general liability coverage, on every job." },
  {
    q: "What if I'm not happy with the job?",
    a: "Tell us within 7 days of the job and we'll redo it free. Reply to the completion text or call us, and we'll schedule the redo within three business days.",
  },
];

export default function Home() {
  return (
    <>
      <HomeFilm />
      <TrustStrip title="Three promises, in writing" />

      <section className="px-[var(--gutter)] py-20 lg:py-32">
        <div className="mb-12 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="h-page max-w-[10em]">Everything outside your front door</h2>
          <p className="max-w-[46ch]">Book two or more on the same visit and you get one price for all of it.</p>
        </div>
        <ServiceIndex items={[...navServices, commercial]} />
      </section>

      <section className="bg-panel px-[var(--gutter)] py-20 lg:py-28">
        <h2 className="h-page max-w-[11em]">How a wash gets booked</h2>
        <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
          {steps.map((s) => (
            <li key={s.title}>
              <h3 className="h-card max-w-[11em]">{s.title}</h3>
              <p className="mt-3 max-w-[42ch]">{s.body}</p>
            </li>
          ))}
        </ol>
        <Link href="/pricing" className="text-link mt-10 inline-block">
          What sets the price
        </Link>
      </section>

      <Owner short />

      <Faq items={faqs} group="home-faq" />
      <CtaBand
        title="Pearland, League City, Friendswood and Clear Lake"
        body="That's where we're washing first. If you live there, we'll quote you a fixed price today."
      />
    </>
  );
}
