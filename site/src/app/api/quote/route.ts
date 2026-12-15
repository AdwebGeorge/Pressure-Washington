import { NextResponse, type NextRequest } from "next/server";

// Receives quote and bid requests from /get-your-price and /commercial.
// TODO (Christian): create the lead in the dashboard, notify George by text and email,
// and send the first text only when consent.service is true.

type Payload = {
  mode?: "home" | "bid";
  services?: string[];
  contact?: {
    name?: string;
    company?: string;
    phone?: string;
    email?: string;
    address?: string;
    timing?: string;
    website?: string;
  };
  consent?: { service?: boolean; review?: boolean; serviceText?: string; reviewText?: string; shownAt?: string };
};

export async function POST(req: NextRequest) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Answer as if it worked and drop the request.
  if (body.contact?.website) return NextResponse.json({ ok: true });

  const c = body.contact ?? {};
  const missing = [
    !body.services?.length && "services",
    !c.name?.trim() && "name",
    (c.phone ?? "").replace(/\D/g, "").length < 10 && "phone",
    !c.address?.trim() && "address",
  ].filter(Boolean);
  if (missing.length) return NextResponse.json({ ok: false, missing }, { status: 422 });

  // Consent record kept with every submission (quote-form spec, section 2): checkbox states,
  // the exact wording shown, a timestamp and the IP address. Keep for at least five years.
  const consentRecord = {
    service: Boolean(body.consent?.service),
    review: Boolean(body.consent?.review),
    serviceText: body.consent?.serviceText,
    reviewText: body.consent?.reviewText,
    shownAt: body.consent?.shownAt,
    receivedAt: new Date().toISOString(),
    ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
  };

  // Logs no contact details. Store the full payload and consentRecord in the dashboard instead.
  console.log("[quote]", JSON.stringify({ mode: body.mode, services: body.services, consentService: consentRecord.service, consentReview: consentRecord.review }));

  return NextResponse.json({ ok: true });
}
