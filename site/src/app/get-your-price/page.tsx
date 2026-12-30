import type { Metadata } from "next";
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
      <section className="px-[var(--gutter)] pb-20 pt-10 lg:pb-28 lg:pt-16">
        <h1 className="h-hero">Get your price</h1>
        <p className="lede mt-4 max-w-[46ch]">Three quick questions. We&apos;ll call you today with one fixed price, and it won&apos;t change when the crew arrives.</p>
        <div className="mt-10">
          <QuoteForm />
        </div>
      </section>
      <TrustStrip />
    </>
  );
}
