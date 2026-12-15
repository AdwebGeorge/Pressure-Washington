import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc from "@/components/legal/LegalDoc";
import { cardWording, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service | Pressure Washington",
  description: "Pressure Washington's terms: pricing, payment, refunds, preparing for your job and the 7-day redo guarantee.",
  alternates: { canonical: "/terms" },
};

const sections = [
  { id: "price", title: "Your price" },
  { id: "payment", title: "Payment" },
  { id: "refunds", title: "Refunds and rescheduling" },
  { id: "prepare", title: "Before we arrive" },
  { id: "guarantee", title: "7-day redo guarantee" },
  { id: "exclusions", title: "What the guarantee doesn't cover" },
  { id: "damage", title: "Damage" },
  { id: "photos", title: "Photos" },
  { id: "contact", title: "Contact" },
];

export default function Terms() {
  return (
    <LegalDoc title="Terms of service" path="/terms" updated="December 2026" sections={sections}>
      <h2 id="price">Your price</h2>
      <p>
        We quote a fixed price for the work you describe and confirm it in writing. That price does not change on the day. Work you add after the quote is priced separately and only done once you agree to the new price.
      </p>
      {/* Tax wording is an open decision (Ch. 3, item 7). Add "plus tax" or "tax included" here. */}

      <h2 id="payment">Payment</h2>
      <p>{cardWording}</p>
      <p>Card details are entered on our payment processor&apos;s secure page. Crews do not take payment at your home.</p>

      <h2 id="refunds">Refunds and rescheduling</h2>
      <ul>
        <li>If we can&apos;t make your scheduled day, you choose a full refund or a new date.</li>
        <li>If weather makes the work unsafe or ineffective, we move the date at no cost.</li>
        <li>If you need to move your date, tell us as early as you can and we&apos;ll find a new one.</li>
      </ul>

      <h2 id="prepare">Before we arrive</h2>
      <ul>
        <li>Close all windows and doors.</li>
        <li>Move vehicles off the driveway.</li>
        <li>Put away patio furniture, planters and anything fragile near the work area.</li>
        <li>Make sure an outdoor tap is working. The crew uses your water.</li>
        <li>Tell us about leaky window or door seals, loose paint or anything already damaged.</li>
      </ul>
      <p>You don&apos;t need to be home.</p>

      <h2 id="guarantee">7-day redo guarantee</h2>
      <p>
        If anything about the cleaning isn&apos;t right, tell us within 7 days of the job and we&apos;ll redo that work free. We acknowledge within one business hour and schedule the redo within three business days. See <Link href="/guarantee">how the guarantee works</Link>.
      </p>

      <h2 id="exclusions">What the guarantee doesn&apos;t cover</h2>
      <ul>
        <li>Damage or wear that was there before the job. Crews take before-photos as a record.</li>
        <li>Oxidation on siding.</li>
        <li>Water getting in through failed window or door seals.</li>
        <li>Worn or brittle screens.</li>
        <li>Stains that do not fully lift, including rust and oil.</li>
        <li>Loose or failing paint.</li>
      </ul>

      <h2 id="damage">Damage</h2>
      <p>Every crew carries general liability coverage. If you believe something was damaged, tell us the same day with photos and we&apos;ll take care of it.</p>

      <h2 id="photos">Photos</h2>
      <p>Crews photograph the work area before and after every job. We send you the photos and may use them, without your name or address, to show our work.</p>

      <h2 id="contact">Contact</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
      </p>
    </LegalDoc>
  );
}
