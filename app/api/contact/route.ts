import { NextResponse } from "next/server";
import { z } from "zod";
const schema = z.object({ name: z.string().trim().min(1).max(80), email: z.string().trim().email().max(120), message: z.string().trim().min(10).max(2000), website: z.string().optional() });
const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 3) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check your input." }, { status: 400 });
  const { name, email, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true });
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ error: "Contact form is not configured." }, { status: 503 });
  const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject: `Portfolio message from ${name}`.slice(0, 120), html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>` }) });
  if (!res.ok) return NextResponse.json({ error: "Could not send message." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
