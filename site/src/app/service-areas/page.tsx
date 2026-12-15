import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import TrustStrip from "@/components/TrustStrip";
import TexasMap from "@/components/areas/TexasMap";
import ZipCheck from "@/components/areas/ZipCheck";

export const metadata: Metadata = {
  title: "Pressure Washing Service Areas in Texas | Pressure Washington",
  description:
    "Pressure Washington books fixed-price pressure washing across Texas: Houston, Dallas–Fort Worth, Austin, San Antonio and beyond. Find your city or check your ZIP code.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreas() {
  return (
    <>
      <section className="wrap pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Breadcrumbs items={[{ href: "/service-areas", label: "Service areas" }]} />
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h1 className="h-hero max-w-[13ch]">Pressure washing across Texas.</h1>
          <p className="lede max-w-[44ch] text-ink/85">
            The same fixed price, insured crews and 7-day redo guarantee, wherever you are in the state. Zoom into your area or search for your city.
          </p>
        </div>
        <div className="mt-12">
          <TexasMap />
        </div>
      </section>

      <section className="border-y border-line bg-panel py-16 lg:py-20">
        <div className="wrap">
          <ZipCheck />
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src="/images/service-areas.jpg" alt="Residential street lined with homes and palm trees" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src="/images/aerial-suburb.jpg" alt="Aerial view of a suburban neighborhood" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <TrustStrip />
      <CtaBand />
    </>
  );
}
