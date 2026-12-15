import type { Metadata } from "next";
import Image from "next/image";
import TrustStrip from "@/components/TrustStrip";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/contact/ContactForm";
import ContactPanel from "@/components/contact/ContactPanel";

export const metadata: Metadata = {
  title: "Contact Pressure Washington",
  description: "Call, text or email Pressure Washington. Same-day replies, and a fixed price the day you ask.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <section className="wrap pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Breadcrumbs items={[{ href: "/contact", label: "Contact" }]} />
        <h1 className="h-hero mt-4 max-w-[14ch]">Call, text or write. We answer the same day.</h1>
        <div className="mt-10">
          <ContactPanel />
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
          <div className="bg-base p-6 md:p-10">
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
