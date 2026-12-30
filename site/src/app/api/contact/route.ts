import { NextResponse, type NextRequest } from "next/server";
import { contactEmail, notifyOwners, record, text } from "@/lib/notify";

// Receives messages from /contact and emails them to the owners.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = record(await req.json());
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (text(body.website)) return NextResponse.json({ ok: true }); // honeypot
  if (!text(body.name) || !text(body.reach) || !text(body.message)) return NextResponse.json({ ok: false }, { status: 422 });

  const sent = await notifyOwners(contactEmail(body));
  console.log("[contact]", JSON.stringify({ sent })); // no contact details in logs
  if (!sent) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true });
}
