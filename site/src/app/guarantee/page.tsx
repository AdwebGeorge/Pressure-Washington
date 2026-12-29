import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import SceneHero from "@/components/SceneHero";
import TrustStrip from "@/components/TrustStrip";
import CoverageChecker from "@/components/guarantee/CoverageChecker";
import RedoTimeline from "@/components/guarantee/RedoTimeline";
import { pageScripts } from "@/scene/scripts";

export const metadata: Metadata = {
  title: "7-Day Redo Guarantee | Pressure Washington",
  description:
    "Every Pressure Washington job is covered by a 7-day redo guarantee. If anything isn't right, tell us within 7 days and we'll redo it free. See what's covered and how to claim.",
  alternates: { canonical: "/guarantee" },
};

const claim = [
  { t: "Tell us", b: "Reply to your completion text or call us within 7 days of the job." },
  { t: "Send a photo", b: "One or two photos of what isn't right, so the crew knows exactly what to fix." },
  { t: "We redo it", b: "We acknowledge within one business hour and schedule the redo within three business days. Free." },
];

export default function Guarantee() {
  return (
    <>
      <SceneHero
        wash="house"
        script={pageScripts.guarantee}
        poster="/scenes/guarantee.jpg"
        alt="A Pressure Washington crew member washing the front of a house"
        crumbs={[{ href: "/guarantee", label: "Guarantee" }]}
        title="If it isn't right, we redo it free"
        lead="That's the 7-day redo guarantee. Tell us within 7 days of the job and we'll come back and fix it."
      />
      <TrustStrip />

      <section className="bg-panel py-20 lg:py-28">
        <div className="px-[var(--gutter)]">
          <h2 className="h-section max-w-[22ch]">Seven days, starting when the crew packs up.</h2>
          <p className="mb-10 mt-3 max-w-[56ch] text-ink/85">Drag the slider or tap a day to see where you stand.</p>
          <RedoTimeline />
        </div>
      </section>

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <h2 className="h-section">How to claim it</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {claim.map((c) => (
            <li key={c.t} className="border-t-2 border-navy pt-5">
              <p className="mt-2 font-display text-2xl font-bold text-navy">{c.t}</p>
              <p className="mt-1.5 text-ink/80">{c.b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="px-[var(--gutter)]">
          <h2 className="h-section">Is it covered?</h2>
          <p className="mb-10 mt-3 max-w-[56ch] text-ink/85">
            The guarantee covers the cleaning we were booked to do. Pick the situation closest to yours.
          </p>
          <CoverageChecker />
          <p className="mt-10 text-[0.95rem] text-muted">
            The full wording is in our <Link href="/terms" className="underline underline-offset-2">terms</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
