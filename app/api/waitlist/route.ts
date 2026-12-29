import { NextResponse } from "next/server";
import { joinWaitlist } from "@/app/actions";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || !("email" in body) || typeof body.email !== "string") {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const result = await joinWaitlist(body.email);
  if (result.success) return NextResponse.json({ ok: true });
  const status = result.message.startsWith("Please enter") ? 400 : result.message.startsWith("Too many") ? 429 : result.message.startsWith("Service temporarily") ? 503 : 500;
  return NextResponse.json({ error: result.message }, { status });
}
