import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.company === "string" && body.company.trim()) return Response.json({ ok: true });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 120) return Response.json({ error: "Bitte Ihren Namen angeben." }, { status: 400 });
  if (!EMAIL_RE.test(email) || email.length > 200)
    return Response.json({ error: "Bitte eine gültige E-Mail-Adresse angeben." }, { status: 400 });
  if (!message || message.length > 5000)
    return Response.json({ error: "Bitte eine Nachricht (max. 5000 Zeichen) eingeben." }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "Kontaktformular ist derzeit nicht verfügbar." }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM ?? "Website Kontakt <kontakt@giosha.dev>",
    to: process.env.CONTACT_TO ?? "meet@giosha.dev",
    replyTo: email,
    subject: `Neue Anfrage von ${name}`,
    text: `Name: ${name}\nE-Mail: ${email}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${escape(name)}<br><strong>E-Mail:</strong> ${escape(email)}</p><p style="white-space:pre-wrap">${escape(message)}</p>`,
  });

  if (error) {
    console.error("Resend error", error);
    return Response.json({ error: "Senden fehlgeschlagen. Bitte später erneut versuchen." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
