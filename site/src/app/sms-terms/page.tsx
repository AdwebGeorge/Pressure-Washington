import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc from "@/components/legal/LegalDoc";
import SmsPreview from "@/components/legal/SmsPreview";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "SMS Terms | Pressure Washington",
  description: "Terms for Pressure Washington text messages: what we send, how often, and how to stop them.",
  alternates: { canonical: "/sms-terms" },
};

const sections = [
  { id: "program", title: "The program" },
  { id: "messages", title: "What we send" },
  { id: "frequency", title: "How often" },
  { id: "cost", title: "Cost" },
  { id: "stop", title: "Opting out" },
  { id: "help", title: "Getting help" },
  { id: "carriers", title: "Carriers" },
  { id: "privacy", title: "Privacy" },
];

export default function SmsTerms() {
  return (
    <LegalDoc title="SMS terms" path="/sms-terms" updated="December 2026" sections={sections} aside={<SmsPreview />}>
      <h2 id="program">The program</h2>
      <p>
        Pressure Washington Service Alerts is the text message program run by Pressure Washington. You join it by ticking the text message box on our quote form or by agreeing on the phone when you book.
      </p>
      <p>Agreeing to texts is not a condition of buying anything from us.</p>

      <h2 id="messages">What we send</h2>
      <ul>
        <li>A confirmation that we received your quote request</li>
        <li>Your booking confirmation, with the date, arrival window and fixed price</li>
        <li>A reminder the evening before your appointment</li>
        <li>A message when your crew is on the way</li>
        <li>A completion message with photos</li>
        <li>One review request after your service, only if you agreed to it separately</li>
      </ul>
      <p>We don&apos;t send marketing texts under this program.</p>

      <h2 id="frequency">How often</h2>
      <p>Message frequency varies. Expect up to about 8 messages per job.</p>

      <h2 id="cost">Cost</h2>
      <p>Message and data rates may apply, depending on your mobile plan. We don&apos;t charge for texts.</p>

      <h2 id="stop">Opting out</h2>
      <p>
        Reply <strong>STOP</strong> to any message to stop all texts from us. You&apos;ll get one message confirming it. If you change your mind, reply <strong>START</strong>.
      </p>
      <p>If you opt out, we&apos;ll send your confirmations and reminders by email and call you when we need to.</p>

      <h2 id="help">Getting help</h2>
      <p>
        Reply <strong>HELP</strong> to any message, call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2 id="carriers">Carriers</h2>
      <p>Mobile carriers are not liable for delayed or undelivered messages.</p>

      <h2 id="privacy">Privacy</h2>
      <p>
        We don&apos;t sell your mobile number or share it, or your text message opt-in, with third parties for their marketing. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </LegalDoc>
  );
}
