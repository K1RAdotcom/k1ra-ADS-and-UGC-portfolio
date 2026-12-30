/**
 * Cloudflare Pages Function: POST /api/contact
 * - Checks honeypot spam trap
 * - Verifies Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured
 * - Stores enquiry in Cloudflare D1 (binding: DB)
 * - Optional webhook (NOTIFICATION_WEBHOOK_URL) e.g. free Google Apps Script
 *   for instant email alerts + auto-acknowledgement with zero custom domain required.
 */

interface Env {
  DB?: {
    prepare: (query: string) => {
      bind: (...values: unknown[]) => {
        run: () => Promise<unknown>;
      };
    };
  };
  TURNSTILE_SECRET_KEY?: string;
  NOTIFICATION_WEBHOOK_URL?: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  platform?: string;
  quantity?: string | number;
  deadline?: string;
  budget?: string;
  message?: string;
  link?: string;
  website?: string; // honeypot
  'cf-turnstile-response'?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  // Honeypot trap
  if (body.website && body.website.trim().length > 0) {
    return json({ ok: true }, 200);
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const service = (body.service || 'not-sure').trim();
  const platform = (body.platform || 'Multiple platforms').trim();
  const quantity = Math.max(1, Math.min(50, Number(body.quantity || 1) || 1));
  const deadline = (body.deadline || '').trim();
  const budget = (body.budget || '').trim();
  const message = (body.message || '').trim();
  const referenceLink = (body.link || '').trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return json({ error: 'Please complete your name, valid email, and project details.' }, 400);
  }

  // Verify Turnstile when secret key is configured
  if (env.TURNSTILE_SECRET_KEY) {
    const token = body['cf-turnstile-response'] || '';
    if (!token) {
      return json({ error: 'Please complete the spam check and try again.' }, 400);
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    });
    const verifyJson = (await verifyRes.json()) as { success?: boolean };
    if (!verifyJson.success) {
      return json({ error: 'Spam check failed. Please refresh and try again.' }, 403);
    }
  }

  // Store enquiry in Cloudflare D1
  if (env.DB) {
    await env.DB.prepare(
      `INSERT INTO enquiries (name, email, service, platform, quantity, deadline, budget, message, reference_link)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(name, email, service, platform, quantity, deadline, budget, message, referenceLink)
      .run();
  }

  // Optional webhook for email alert + client auto-acknowledgement
  if (env.NOTIFICATION_WEBHOOK_URL) {
    try {
      await fetch(env.NOTIFICATION_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          service,
          platform,
          quantity,
          deadline,
          budget,
          message,
          referenceLink,
          submittedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Do not fail the visitor confirmation if notification webhook hiccups
    }
  }

  return json({ ok: true }, 200);
}

function json(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
