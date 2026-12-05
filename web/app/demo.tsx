'use client';

import { useState } from 'react';
import { celebrate } from './feedback';
import PostArt, { type PostKind } from './post-art';

type Status = 'pending' | 'okay' | 'change';
const POSTS: { d: string; cap: string; kind: PostKind }[] = [
  { d: 'Mon 07', cap: 'New menu drop. Swipe →', kind: 'menu' },
  { d: 'Wed 09', cap: 'Behind the counter, 6am.', kind: 'coffee' },
  { d: 'Fri 11', cap: 'Weekend hours are here.', kind: 'hours' },
  { d: 'Tue 15', cap: 'Meet the team: Arjun.', kind: 'team' },
  { d: 'Thu 17', cap: 'Pour-over, slowly.', kind: 'pour' },
  { d: 'Sat 19', cap: 'Holiday gift boxes. Link in bio.', kind: 'gift' },
];

// The client's side of an approval link, playable in the page.
export default function Demo() {
  const [status, setStatus] = useState<Status[]>(() => POSTS.map(() => 'pending'));
  const set = (i: number, s: Status) => setStatus((prev) => prev.map((v, j) => (j === i ? (v === s ? 'pending' : s) : v)));
  const decided = status.filter((s) => s !== 'pending').length;
  const changes = status.filter((s) => s === 'change').length;
  const done = decided === POSTS.length;

  return (
    <div className="demo">
      <div className="demo-bar">
        <span>Brewhouse · December</span>
        <span className="demo-progress" aria-hidden="true"><i style={{ width: `${(decided / POSTS.length) * 100}%` }} /></span>
        <span aria-live="polite">{decided}/{POSTS.length}</span>
      </div>

      <ul className="demo-grid">
        {POSTS.map((p, i) => (
          <li key={p.d} className={`demo-post is-${status[i]}`}>
            <span className="demo-img">
              <PostArt kind={p.kind} />
              {status[i] === 'okay' && <span className="demo-badge">Okay</span>}
              {status[i] === 'change' && <span className="demo-badge ch">Change</span>}
            </span>
            <span className="demo-date">{p.d}</span>
            <span className="demo-cap">{p.cap}</span>
            <span className="demo-actions">
              <button type="button" aria-pressed={status[i] === 'okay'} onClick={(e) => { if (status[i] !== 'okay') celebrate(e.currentTarget); set(i, 'okay'); }}>Okay ✓</button>
              <button type="button" aria-pressed={status[i] === 'change'} onClick={() => set(i, 'change')}>Change</button>
            </span>
          </li>
        ))}
      </ul>

      <div className="demo-foot">
        {done ? (
          <>
            <span className="demo-msg">
              {changes ? `Sent. ${changes} change${changes > 1 ? 's' : ''} back to your agency.` : 'Month approved. Your agency just got a ping.'}
            </span>
            <button type="button" className="demo-link" onClick={() => setStatus(POSTS.map(() => 'pending'))}>Reset</button>
          </>
        ) : (
          <>
            <span className="demo-msg muted">Tap a post, or do the whole month at once.</span>
            <button type="button" className="demo-all" onClick={(e) => { celebrate(e.currentTarget); setStatus((prev) => prev.map((s) => (s === 'pending' ? 'okay' : s))); }}>Approve all</button>
          </>
        )}
      </div>
    </div>
  );
}
