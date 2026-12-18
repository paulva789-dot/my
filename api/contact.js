/**
 * POST /api/contact — sends a contact-form message through Resend.
 *
 * Runs on Vercel's Node runtime, so the API key stays on the server and is
 * never part of the browser bundle. Set these in the Vercel project settings
 * (Settings -> Environment Variables), never in the repository:
 *
 *   RESEND_API_KEY   required — from resend.com/api-keys
 *   CONTACT_TO       optional — where messages are delivered
 *   CONTACT_FROM     optional — verified sender, e.g. "Portfolio <hi@yourdomain>"
 */

const TO = process.env.CONTACT_TO || "pauloeloundou@icloud.com";
const FROM = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Email is not configured on the server." });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body || {};

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const subject = clean(body.subject, LIMITS.subject);
  const message = clean(body.message, LIMITS.message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are all required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "That email address does not look right." });
  }

  const heading = subject || "New message from the portfolio";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `${heading} — ${name}`,
        text: `From: ${name} <${email}>\nSubject: ${heading}\n\n${message}`,
        html:
          `<p><strong>From:</strong> ${escapeHtml(name)} ` +
          `&lt;${escapeHtml(email)}&gt;</p>` +
          `<p><strong>Subject:</strong> ${escapeHtml(heading)}</p>` +
          `<hr><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
    });

    if (!response.ok) {
      // Log the provider's reason server-side; never return it to the browser.
      console.error("Resend rejected the message:", response.status, await response.text());
      return res.status(502).json({ error: "The message could not be sent. Please try again." });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Failed to reach Resend:", error);
    return res.status(502).json({ error: "The message could not be sent. Please try again." });
  }
}

function safeParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}
