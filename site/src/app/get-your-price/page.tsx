import type { Metadata } from "next";
import Image from "next/image";
import TrustStrip from "@/components/TrustStrip";
import QuoteForm from "@/components/quote/QuoteForm";

export const metadata: Metadata = {
  title: "Get Your Price | Pressure Washington",
  description:
    "Tell us what needs cleaning and get one fixed price today. Pressure washing, house washing, roof cleaning, driveways, decks, patios, fences and gutters.",
  alternates: { canonical: "/get-your-price" },
};

export default function GetYourPrice() {
  return (
    <>
      <section className="relative h-44 overflow-hidden md:h-56">
        <Image src="/images/home-hero.jpg" alt="" fill preload fetchPriority="high" loading="eager" sizes="100vw" className="object-cover object-[50%_60%]" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="wrap">
            <div className="inline-block bg-base px-5 pb-0 pt-5 md:px-8 md:pt-7">
              <h1 className="h-page">Get your price</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap pb-20 pt-6 md:pt-8 lg:pb-28">
        <p className="lede max-w-[52ch] text-ink/85">
          Three quick questions. We&apos;ll call you today with one fixed price, and it won&apos;t change when the crew arrives.
        </p>
        <div className="mt-10">
          <QuoteForm />
        </div>
      </section>
      <TrustStrip />
    </>
  );
}
