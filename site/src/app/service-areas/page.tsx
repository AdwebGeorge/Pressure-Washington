import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import TrustStrip from "@/components/TrustStrip";
import AreaMap from "@/components/areas/AreaMap";

export const metadata: Metadata = {
  title: "Pressure Washing in Pearland, League City, Friendswood and Clear Lake | Pressure Washington",
  description:
    "Fixed-price pressure washing in Pearland, League City, Friendswood and Clear Lake, southeast of Houston. Check your ZIP code and get a price the same day.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreas() {
  return (
    <>
      <AreaMap />
      <TrustStrip />
      <section className="grid lg:grid-cols-2">
        <div className="relative min-h-[20rem]">
          <Image src="/images/aerial-suburb.jpg" alt="Aerial view of a suburban neighborhood" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-[var(--gutter)] py-16 lg:py-28">
          <h2 className="h-section max-w-[11em]">Humid air is hard on a house</h2>
          <p className="mt-5 max-w-[52ch]">
            These towns lie between Houston and Galveston Bay, and the warm, damp air feeds algae on siding, shingles and concrete. North-facing walls and anything under a tree usually go green first.
          </p>
          <p className="mt-4 max-w-[52ch]">Live just outside the line, or manage property across several towns? Ask anyway, and we&apos;ll tell you whether we can get to you.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
