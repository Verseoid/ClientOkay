'use client';

import { useState, type FormEvent } from 'react';

// Posts to /api/waitlist (Cloudflare Pages Function, functions/api/waitlist.ts).
// Without JS the plain form post works too and the server redirects to /joined.
export default function WaitlistForm() {
  const [note, setNote] = useState('Early access for agencies. No spam, one email when it’s ready.');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem('email') as HTMLInputElement;
    const trap = form.elements.namedItem('company') as HTMLInputElement;
    if (!input.checkValidity()) { setNote('Please enter a valid email.'); input.focus(); return; }
    setBusy(true);
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: input.value, company: trap.value }),
      });
      if (r.ok) { window.location.assign('/joined'); return; }
      setNote(r.status === 429 ? 'Too many tries. Please wait a bit and try again.' : 'That didn’t work. Check the email and try again.');
    } catch {
      setNote('Couldn’t reach the server. Please try again.');
    }
    setBusy(false);
  }

  return (
    <>
      <form className="wl-form" action="/api/waitlist" method="post" noValidate onSubmit={onSubmit}>
        <label htmlFor="email" className="sr">Work email</label>
        <input id="email" name="email" type="email" placeholder="you@agency.com" autoComplete="email" maxLength={254} required />
        {/* Honeypot: hidden from people, bots fill it in */}
        <input name="company" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <button type="submit" className="magnetic" disabled={busy}>{busy ? 'Joining…' : 'Join waitlist'} <span aria-hidden="true">→</span></button>
      </form>
      <p className="wl-note" role="status">{note}</p>
    </>
  );
}
