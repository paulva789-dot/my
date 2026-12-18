/**
 * Contact-form delivery.
 *
 * The browser only ever talks to our own /api/contact function. The Resend
 * API key lives in a server environment variable, so it is never shipped in
 * the bundle — anything imported here would be public.
 */

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendEmail(data: ContactMessage): Promise<void> {
  let response: Response;

  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  if (!response.ok) {
    const reason = await response
      .json()
      .then((body: { error?: string }) => body.error)
      .catch(() => undefined);
    throw new Error(reason || "The message could not be sent. Please try again.");
  }
}
