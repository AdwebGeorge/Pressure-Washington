import type { Metadata } from "next";
import Image from "next/image";
import TrustStrip from "@/components/TrustStrip";
import SceneHero from "@/components/SceneHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactPanel from "@/components/contact/ContactPanel";
import { pageScripts } from "@/scene/scripts";

export const metadata: Metadata = {
  title: "Contact Pressure Washington",
  description: "Call, text or email Pressure Washington. Same-day replies, and a fixed price the day you ask.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <SceneHero
        script={pageScripts.contact}
        poster="/scenes/contact.jpg"
        alt="A clean house at dusk with its lights on"
        crumbs={[{ href: "/contact", label: "Contact" }]}
        title="Call, text or write"
        lead="We answer the same day, and a price costs nothing."
      />
      <section className="px-[var(--gutter)] py-16 lg:py-24">
        <ContactPanel />
      </section>

      <section className="border-t border-line bg-panel">
        <div className="px-[var(--gutter)] grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
          <div className="rounded-[4px] bg-white p-6 md:p-10">
            <h2 className="h-section mb-6">Send us a message</h2>
            <ContactForm />
          </div>
          <div className="relative min-h-[18rem] overflow-hidden">
            <Image src="/images/patio-concrete.jpg" alt="Two outdoor chairs on a clean concrete patio at dusk" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <TrustStrip />
    </>
  );
}
