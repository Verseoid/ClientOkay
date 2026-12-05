import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'You’re on the list — ClientOkay', robots: { index: false } };

const BUBBLE = 'M20 8H80A12 12 0 0 1 92 20V64A12 12 0 0 1 80 76H42L22 92V76H20A12 12 0 0 1 8 64V20A12 12 0 0 1 20 8Z';

// Where the waitlist form lands after a successful signup.
export default function Joined() {
  return (
    <main className="joined">
      <svg className="joined-mark" viewBox="0 0 100 100" aria-hidden="true">
        <path fill="var(--coral)" d={BUBBLE} />
        <path d="M30 42L44 56L70 30" fill="none" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="label">Waitlist</span>
      <h1>You’ve been added<br />to the <em>waitlist.</em></h1>
      <p>Thanks for signing up. We’ll email you once, when early access opens for your agency.</p>
      <a href="/" className="pill">Back to ClientOkay</a>
    </main>
  );
}
