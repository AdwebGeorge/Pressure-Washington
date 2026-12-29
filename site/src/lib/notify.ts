import {
  drivewaySize,
  fenceLength,
  flatSize,
  livingArea,
  problems,
  propertyTypes,
  roofType,
  serviceOptions,
  siding,
  stories,
} from "./form-options";

// Emails form submissions to the owners through Resend (https://resend.com).
// Settings come from environment variables, never from code: this repository is public.
// See .env.example.

type Json = Record<string, unknown>;

// Form values arrive from the open internet, so nothing about their type or length is trusted.
export function text(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
export function record(value: unknown): Json {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Json) : {};
}
export function list(value: unknown, max = 20): string[] {
  return Array.isArray(value) ? value.slice(0, max).map((v) => text(v, 60)).filter(Boolean) : [];
}

const label = (options: { key: string; label: string; hint?: string }[], key: string) => {
  const found = options.find((o) => o.key === key);
  return found ? (found.hint ? `${found.label} (${found.hint})` : found.label) : key;
};
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

export type Email = { subject: string; body: string; replyTo?: string };
export type Consent = { service: boolean; serviceText: string; shownAt: string; receivedAt: string; ip: string | null };

export function quoteEmail(body: Json, consent: Consent): Email {
  const contact = record(body.contact);
  const home = record(body.home);
  const isBid = body.mode === "bid";
  const services = list(body.services).map((k) => label(serviceOptions, k));
  const name = oneLine(text(contact.name, 120));

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", oneLine(text(contact.phone, 40))],
    ["Address", oneLine(text(contact.address, 300))],
    ["Services", services.join(", ")],
  ];
  const add = (title: string, options: { key: string; label: string; hint?: string }[], value: unknown) => {
    const key = text(value, 60);
    if (key) rows.push([title, label(options, key)]);
  };
  add("Property type", propertyTypes, record(body.bid).propertyType);
  add("Stories", stories, home.stories);
  add("Living area", livingArea, home.area);
  add("Siding", siding, home.siding);
  add("Roof", roofType, home.roof);
  add("Driveway", drivewaySize, home.driveway);
  add("Patio", flatSize, home.patioSize);
  add("Deck", flatSize, home.deckSize);
  add("Fence", fenceLength, home.fence);
  const found = list(home.problems).map((k) => label(problems, k));
  if (found.length) rows.push(["Problem areas", found.join(", ")]);

  return {
    subject: `New ${isBid ? "bid" : "quote"} request: ${name}`,
    body: [
      ...rows.map(([k, v]) => `${k}: ${v}`),
      "",
      consent.service ? "Texting: OK to text about this quote." : "Texting: NOT agreed. Call only, do not text.",
      "",
      "--- Consent record (keep for at least five years) ---",
      `Agreed to texts: ${consent.service ? "yes" : "no"}`,
      `Form sent: ${consent.shownAt || "not given"}`,
      `Received: ${consent.receivedAt}`,
      `IP address: ${consent.ip ?? "not available"}`,
      `Wording shown: ${consent.serviceText || "not given"}`,
    ].join("\n"),
  };
}

const topics: Record<string, string> = { price: "A new price", booked: "A booked job", redo: "A redo", other: "Something else" };

export function contactEmail(body: Json): Email {
  const name = oneLine(text(body.name, 120));
  const reach = oneLine(text(body.reach, 200));
  const topic = topics[text(body.topic, 30)] ?? "Not given";
  return {
    subject: `Website message (${topic}): ${name}`,
    body: [`Name: ${name}`, `Reach them at: ${reach}`, `About: ${topic}`, "", text(body.message, 5000)].join("\n"),
    replyTo: /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(reach) ? reach : undefined,
  };
}

// Returns true only when the email service accepted the message, so a form never
// tells a customer "sent" when nobody was told.
export async function notifyOwners(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_EMAIL_FROM;
  const to = (process.env.LEAD_EMAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !from || !to.length) {
    console.error("[notify] Not sent: set RESEND_API_KEY, LEAD_EMAIL_FROM and LEAD_EMAIL_TO.");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: email.subject, text: email.body, reply_to: email.replyTo }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Only the short error name: the full message can contain an email address.
      const why: unknown = await res.json().catch(() => null);
      console.error("[notify] Email service refused the message:", res.status, text(record(why).name, 60));
    }
    return res.ok;
  } catch (err) {
    console.error("[notify] Email service unreachable:", err instanceof Error ? err.name : "unknown error");
    return false;
  }
}
