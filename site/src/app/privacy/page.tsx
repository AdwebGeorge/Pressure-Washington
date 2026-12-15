import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc from "@/components/legal/LegalDoc";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Pressure Washington",
  description: "What Pressure Washington collects, how it's used, and who it's shared with.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { id: "collect", title: "What we collect" },
  { id: "use", title: "How we use it" },
  { id: "share", title: "Who we share it with" },
  { id: "sms", title: "Text messages" },
  { id: "payment", title: "Payment details" },
  { id: "keep", title: "How long we keep it" },
  { id: "choices", title: "Your choices" },
  { id: "contact", title: "Contact" },
];

export default function Privacy() {
  return (
    <LegalDoc title="Privacy policy" path="/privacy" updated="December 2026" sections={sections}>
      <h2 id="collect">What we collect</h2>
      <ul>
        <li>What you give us: your name, phone number, email, service address, details about your home or property, photos you upload, and any notes.</li>
        <li>Records of our calls and messages with you, including call recordings.</li>
        <li>Before and after photos of the work carried out at your address.</li>
        <li>Basic usage data from this website, such as pages viewed and the device and browser used.</li>
      </ul>

      <h2 id="use">How we use it</h2>
      <ul>
        <li>To price, schedule and carry out your job.</li>
        <li>To send confirmations, reminders and receipts.</li>
        <li>To handle redo requests and damage claims.</li>
        <li>To improve the website and our service.</li>
      </ul>

      <h2 id="share">Who we share it with</h2>
      <p>
        We share what&apos;s needed to do the job with the crew assigned to it, and with the companies that provide our payment processing, messaging, email and hosting. They may only use it to provide those services to us.
      </p>
      <p>We don&apos;t sell your personal information.</p>

      <h2 id="sms">Text messages</h2>
      <p>
        <strong>We do not sell mobile numbers, and we do not share mobile numbers or text message opt-in data and consent with third parties or affiliates for marketing or promotional purposes.</strong>
      </p>
      <p>
        We keep a record of your consent to receive texts: what you agreed to, the wording shown, and when. See our <Link href="/sms-terms">SMS terms</Link> for what we send and how to stop it.
      </p>

      <h2 id="payment">Payment details</h2>
      <p>Card details are entered on our payment processor&apos;s secure page. We never see or store your full card number.</p>

      <h2 id="keep">How long we keep it</h2>
      <p>We keep job records, photos and consent records for as long as we need them for our service, our guarantee and our legal obligations. Text message consent records are kept for at least five years.</p>

      <h2 id="choices">Your choices</h2>
      <ul>
        <li>Reply STOP to any text to stop texts.</li>
        <li>Ask us for a copy of what we hold about you, or to correct or delete it.</li>
      </ul>

      <h2 id="contact">Contact</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
      </p>
    </LegalDoc>
  );
}
