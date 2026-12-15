import { NextResponse, type NextRequest } from "next/server";

// Receives messages from /contact. TODO (Christian): forward to George by email and text.
export async function POST(req: NextRequest) {
  let body: { topic?: string; name?: string; reach?: string; message?: string; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!body.name?.trim() || !body.reach?.trim() || !body.message?.trim()) return NextResponse.json({ ok: false }, { status: 422 });
  console.log("[contact]", JSON.stringify({ topic: body.topic })); // no contact details in logs
  return NextResponse.json({ ok: true });
}
