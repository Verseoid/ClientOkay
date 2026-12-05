// POST /api/waitlist — Cloudflare Pages Function. Stores an email in D1.
// Public route: rate limited per hashed IP, honeypot for bots, identical reply for
// new and repeat emails (no way to probe who signed up), nothing logged.

type D1 = {
  prepare(q: string): { bind(...v: unknown[]): { first<T>(): Promise<T | null>; run(): Promise<unknown> } };
};
type Ctx = { request: Request; env: { DB: D1 } };

const EMAIL = /^[^\s@<>"']{1,64}@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const MAX_PER_HOUR = 5;

async function sha256(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }: Ctx) {
  // JS form gets JSON; a plain HTML form post (no JS) gets redirected.
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (status: number) =>
    wantsJson
      ? Response.json({ ok: status === 200 }, { status })
      : Response.redirect(new URL(status === 200 ? '/joined' : '/#waitlist', request.url).toString(), 303);

  let email = '', trap = '';
  try {
    if ((request.headers.get('content-type') ?? '').includes('application/json')) {
      const b = (await request.json()) as Record<string, unknown>;
      email = String(b.email ?? ''); trap = String(b.company ?? '');
    } else {
      const f = await request.formData();
      email = String(f.get('email') ?? ''); trap = String(f.get('company') ?? '');
    }
  } catch { return reply(400); }

  if (trap) return reply(200); // bot filled the hidden field: pretend it worked, store nothing
  email = email.trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return reply(400);

  const ipHash = await sha256(request.headers.get('cf-connecting-ip') ?? 'unknown');
  const recent = await env.DB
    .prepare("SELECT COUNT(*) AS n FROM waitlist WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')")
    .bind(ipHash).first<{ n: number }>();
  if ((recent?.n ?? 0) >= MAX_PER_HOUR) return reply(429);

  await env.DB.prepare('INSERT OR IGNORE INTO waitlist (email, ip_hash) VALUES (?, ?)').bind(email, ipHash).run();
  return reply(200);
}
