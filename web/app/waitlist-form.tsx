'use client';

import { useState, type FormEvent } from 'react';

// ponytail: no backend yet. Set NEXT_PUBLIC_WAITLIST_ENDPOINT (e.g. a Formspree URL) to collect emails.
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT ?? '';

export default function WaitlistForm() {
  const [note, setNote] = useState('Early access for agencies. No spam, one email when it’s ready.');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem('email') as HTMLInputElement;
    if (!input.checkValidity()) { setNote('Please enter a valid email.'); input.focus(); return; }
    if (ENDPOINT) {
      try {
        const r = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: input.value }),
        });
        if (!r.ok) throw new Error(String(r.status));
      } catch { setNote('Something went wrong. Please try again.'); return; }
    } else {
      console.warn('Waitlist endpoint not set; email not stored.');
    }
    form.reset();
    setNote('You’re on the list. We’ll be in touch.');
  }

  return (
    <>
      <form className="wl-form" noValidate onSubmit={onSubmit}>
        <label htmlFor="email" className="sr">Work email</label>
        <input id="email" name="email" type="email" placeholder="you@agency.com" autoComplete="email" required />
        <button type="submit" className="magnetic">Join waitlist <span aria-hidden="true">→</span></button>
      </form>
      <p className="wl-note" role="status">{note}</p>
    </>
  );
}
