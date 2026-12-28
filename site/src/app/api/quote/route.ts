import { NextResponse, type NextRequest } from "next/server";
import { list, notifyOwners, quoteEmail, record, text } from "@/lib/notify";

// Receives quote and bid requests from /get-your-price and /commercial and emails them to the owners.
// TODO (Christian): also create the lead in the dashboard, text George, and send the customer's
// first text only when consent.service is true.

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = record(await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const c = record(body.contact);
  // Honeypot: bots fill the hidden field. Answer as if it worked and drop the request.
  if (text(c.website)) return NextResponse.json({ ok: true });

  const missing = [
    !list(body.services).length && "services",
    !text(c.name) && "name",
    text(c.phone).replace(/\D/g, "").length < 10 && "phone",
    !text(c.address) && "address",
  ].filter(Boolean);
  if (missing.length) return NextResponse.json({ ok: false, missing }, { status: 422 });

  // Consent record kept with every submission (quote-form spec, section 2): checkbox state,
  // the exact wording shown, a timestamp and the IP address. Keep for at least five years.
  // Until there is a dashboard, the notification email is the only copy.
  const consent = record(body.consent);
  const sent = await notifyOwners(
    quoteEmail(body, {
      service: consent.service === true,
      serviceText: text(consent.serviceText, 1000),
      shownAt: text(consent.shownAt, 40),
      receivedAt: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    }),
  );

  // No contact details in logs.
  console.log("[quote]", JSON.stringify({ mode: body.mode === "bid" ? "bid" : "home", sent }));
  if (!sent) return NextResponse.json({ ok: false, error: "Not delivered" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
