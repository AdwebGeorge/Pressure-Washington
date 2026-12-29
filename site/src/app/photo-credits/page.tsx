import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CreditsGrid from "@/components/credits/CreditsGrid";
import { credits } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Photo Credits | Pressure Washington",
  description: "Credits and licenses for the photographs used on this site.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false },
};

export default function PhotoCredits() {
  return (
    <section className="px-[var(--gutter)] pb-24 pt-8 lg:pt-12">
      <Breadcrumbs items={[{ href: "/photo-credits", label: "Photo credits" }]} />
      <h1 className="h-hero mt-4">Photo credits</h1>
      <p className="lede mb-10 mt-4 max-w-[60ch] text-ink/85">
        The photographs on this site are openly licensed images, used with thanks to their creators. They are not photos of our own jobs. Tap a photo for its source and license.
      </p>
      <CreditsGrid credits={credits} />
    </section>
  );
}
