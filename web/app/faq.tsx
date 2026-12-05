'use client';

import { useState } from 'react';

const FAQ = [
  { q: 'Does my client need an account?', hi: 'No account.', a: 'They get one link that opens on their phone. It expires, and it only shows the posts in that batch.' },
  { q: 'Can anything go live without approval?', hi: 'Never.', a: 'A post is scheduled only after a person on the client side taps okay. No exceptions, no auto-publish.' },
  { q: 'Which platforms will it publish to?', hi: 'Through Upload-Post,', a: 'which covers the major social networks. We are building this now, and your logins stay with them, not us.' },
  { q: 'When can my agency use it?', hi: 'Early access first.', a: 'We are opening to a small group of agencies before anyone else. Join the waitlist and we will reach out.' },
];

// One answer always open; answers share one grid cell so the section never changes height.
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-body">
      <div className="faq-qs" role="tablist" aria-orientation="vertical" aria-label="Questions">
        {FAQ.map((f, i) => (
          <button key={f.q} type="button" role="tab" id={`faq-t${i}`} aria-controls={`faq-p${i}`}
            aria-selected={i === open} tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
              if (!d) return;
              e.preventDefault();
              const n = (open + d + FAQ.length) % FAQ.length;
              setOpen(n);
              document.getElementById(`faq-t${n}`)?.focus();
            }}>
            <span className="faq-n">0{i + 1}</span>{f.q}<span className="faq-icon" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="faq-as">
        {FAQ.map((f, i) => (
          <div key={f.q} role="tabpanel" id={`faq-p${i}`} aria-labelledby={`faq-t${i}`}
            className={`faq-a${i === open ? ' is-open' : ''}`} inert={i !== open}>
            <p><mark>{f.hi}</mark> {f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
