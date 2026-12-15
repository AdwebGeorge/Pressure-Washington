import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import GuaranteeSeal from "@/components/GuaranteeSeal";
import Icon from "@/components/Icon";
import TrustStrip from "@/components/TrustStrip";
import WashReveal from "@/components/WashReveal";
import MethodSwitch from "@/components/home/MethodSwitch";
import QuickPicker from "@/components/home/QuickPicker";
import StepsExplorer from "@/components/home/StepsExplorer";
import { services } from "@/lib/services";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pressure Washing Services: Fixed Price, Guaranteed | Pressure Washington",
  description:
    "Your local pressure washing company. House washing, roof cleaning, driveways, decks, patios and gutters at a fixed price, with insured crews and a 7-day redo guarantee. Get your price today.",
  alternates: { canonical: "/" },
};

const cards = [
  ...services.map((s) => ({ href: `/${s.slug}`, name: s.name, blurb: s.navBlurb, image: s.image, alt: s.imageAlt })),
  {
    href: "/soft-washing",
    name: "Soft washing",
    blurb: "Low pressure for siding and roofs, and when we use it.",
    image: "/images/soft-washing.jpg",
    alt: "Home with blue siding and a dark shingle roof",
  },
  {
    href: "/commercial",
    name: "Commercial",
    blurb: "Storefronts, apartment communities, HOAs and parking areas.",
    image: "/images/commercial.jpg",
    alt: "Apartment community with a parking lot",
  },
];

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
  const [first, ...rest] = cards;
  return (
    <>
      {/* The photo is the hero background: it starts dirty and comes clean wherever the visitor moves, swipes or scrolls across it. */}
      <section className="relative isolate flex min-h-[44rem] flex-col justify-end lg:min-h-[max(46rem,calc(100svh-6rem))] lg:justify-center">
        <WashReveal
          fill
          src="/images/hero-clean.jpg"
          dirtySrc="/images/hero-dirty.jpg"
          alt="Two-story home with gray siding, a covered porch and a two-car garage"
          preload
          sizes="100vw"
          focalY={0.42}
          intro={false}
        />
        <div className="pointer-events-none relative z-10 w-full px-5 pb-20 pt-64 md:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div className="pointer-events-auto max-w-[31rem] bg-base p-6 md:p-9">
            <p className="kicker">Your local pressure washing company</p>
            <h1 className="mt-4 text-[clamp(1.875rem,1.3rem+2vw,2.75rem)] leading-[1.08] tracking-[-0.02em]">Know the price before we arrive. Guaranteed results.</h1>
            <p className="mt-4 text-ink/85">
              Pressure washing and power washing for your house, roof, driveway and everything outside. One fixed price today, insured crews, and a free redo if anything isn&apos;t right.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/get-your-price" className="btn btn-primary">
                Get your price
                <Icon name="arrow" className="size-5" strokeWidth={2} />
              </Link>
              <a href={telHref} className="btn btn-tertiary">
                <Icon name="phone" className="size-5" /> {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap pb-12 [&>div]:mt-0 [&>div]:border-t-0 [&>div]:pt-10">
          <QuickPicker />
        </div>
      </section>

      <TrustStrip />

      <section className="wrap py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="h-section max-w-[18ch]">Everything outside your home, cleaned at a fixed price.</h2>
          <p className="max-w-[52ch] text-ink/85 lg:justify-self-end">
            One call covers the house, the roof, the driveway and the yard. Book two or more on the same visit and get one price for all of it.
          </p>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <li className="sm:col-span-2 lg:row-span-2">
            <ServiceCard {...first} big />
          </li>
          {rest.map((c) => (
            <li key={c.href}>
              <ServiceCard {...c} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-panel py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-section max-w-[20ch]">Three steps. One fixed price.</h2>
            <Link href="/pricing" className="text-link">
              How pricing works
            </Link>
          </div>
          <StepsExplorer />
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <MethodSwitch />
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[auto_1fr_1fr] lg:items-center lg:gap-16 lg:py-24">
          <GuaranteeSeal className="w-52 md:w-64" />
          <div>
            <h2 className="h-section">Seven days to tell us if anything isn&apos;t right.</h2>
            <p className="mt-4 text-ink/85">
              Every job comes with our 7-day redo guarantee. Reply to the completion text, send a photo, and we&apos;ll schedule a free redo within three business days.
            </p>
            <Link href="/guarantee" className="btn btn-tertiary mt-6">
              How the guarantee works
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/images/guarantee.jpg" alt="Single-story home with green siding and a stone front" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <div className="border-t border-line bg-base">
        <Faq items={faqs} group="home-faq" />
      </div>

      <CtaBand />
    </>
  );
}

function ServiceCard({
  href,
  name,
  blurb,
  image,
  alt,
  big = false,
}: {
  href: string;
  name: string;
  blurb: string;
  image: string;
  alt: string;
  big?: boolean;
}) {
  return (
    <Link href={href} className="zoom-img group flex h-full flex-col">
      <span className={`relative block overflow-hidden bg-panel ${big ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/3]"}`}>
        <Image src={image} alt={alt} fill sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover" />
      </span>
      <span className="card-top mt-0 block pt-4">
        <span className={`flex items-center justify-between gap-3 font-display font-bold text-snow group-hover:text-snow ${big ? "text-3xl" : "text-xl"}`}>
          {name}
          <Icon name="arrow" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={2} />
        </span>
        <span className="mt-1.5 block text-[0.97rem] text-ink/75">{blurb}</span>
      </span>
    </Link>
  );
}
