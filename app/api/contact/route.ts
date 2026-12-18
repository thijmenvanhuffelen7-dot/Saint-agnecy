import { NextResponse } from "next/server";
import { site } from "@/lib/site";

// Formulieren versturen via Resend (https://resend.com).
// Zet RESEND_API_KEY in Vercel. Zonder sleutel antwoordt deze route met 501
// en opent het formulier het mailprogramma van de bezoeker als terugval.

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige aanvraag" }, { status: 400 });
  }

  // Honeypot ingevuld: doe alsof het gelukt is
  if (typeof data.website === "string" && data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = String(data.email ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Geen mailservice ingesteld" }, { status: 501 });

  const kind = data.kind === "analyse" ? "Aanvraag gratis analyse" : "Nieuwe aanvraag";
  const rows = Object.entries(data)
    .filter(([k]) => !["kind", "website"].includes(k))
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${escape(k)}</td><td>${escape(String(v ?? "")).slice(0, 4000)}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Saint Agency website <website@saintagency.nl>",
      to: [process.env.CONTACT_TO ?? site.email],
      reply_to: email,
      subject: `${kind} via saintagency.nl`,
      html: `<h2>${kind}</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) return NextResponse.json({ error: "Versturen mislukt" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
