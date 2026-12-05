'use client';

import { useEffect, useRef, useState } from 'react';
import { celebrate } from './feedback';
import PostArt from './post-art';

const TONES = ['ink', 'sand', 'coral', 'char', 'paper'];
const START = new Set([1, 3, 5, 8, 10, 12]);

// 01: two weeks of the month. Tap a day to plan or drop a post.
export function StepCalendar() {
  const [days, setDays] = useState(START);
  const toggle = (d: number) => setDays((prev) => {
    const n = new Set(prev);
    if (n.has(d)) n.delete(d); else n.add(d);
    return n;
  });
  return (
    <div className="step-art cal">
      <div className="cal-head"><span>December</span><span>{days.size} posts planned</span></div>
      <div className="cal-grid">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="cal-dow">{d}</span>)}
        {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
          <button key={d} type="button" className={`cal-cell${days.has(d) ? ` has t-${TONES[d % TONES.length]}` : ''}`}
            aria-pressed={days.has(d)} aria-label={`December ${d}${days.has(d) ? ', post planned' : ''}`} onClick={() => toggle(d)}>
            <span>{d}</span>
          </button>
        ))}
      </div>
      <p className="art-hint">Tap a day to plan a post.</p>
    </div>
  );
}

// 02: send the link and watch the client reply.
type Phase = 'draft' | 'sent' | 'read' | 'typing' | 'replied';
export function StepChat() {
  const [phase, setPhase] = useState<Phase>('draft');
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const send = () => {
    timers.current.forEach(clearTimeout);
    setPhase('draft');
    timers.current = [
      window.setTimeout(() => setPhase('sent'), 600),
      window.setTimeout(() => setPhase('read'), 1400),
      window.setTimeout(() => setPhase('typing'), 2000),
      window.setTimeout(() => setPhase('replied'), 3400),
    ];
  };
  // Plays by itself each time the chat comes into view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) send();
      else { timers.current.forEach(clearTimeout); setPhase('draft'); }
    }, { threshold: 0.6 });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); };
  }, []);
  return (
    <div className="step-art chat" ref={root}>
      <div className="chat-top"><span className="chat-av">P</span><span><b>Priya</b><small>Brewhouse</small></span></div>
      <div className="chat-body" aria-live="polite">
        <div className="msg them">Is December ready? Want to get it out of the way 🙏</div>
        {phase !== 'draft' && (
          <div className="msg me">December is ready for you<span className="url">clientokay.com/a/x7Kq…</span>
            <span className="tick">10:42
              {/* WhatsApp-style ticks: second check overlaps the first; coral once read */}
              <svg viewBox="0 0 18 11" className={phase === 'sent' ? '' : 'read'} aria-label={phase === 'sent' ? 'Sent' : 'Read'}>
                <path d="M1 6.2 3.9 9 10 1.6" />
                {phase !== 'sent' && <path d="M7 8.2 7.8 9 13.9 1.6" />}
              </svg>
            </span>
          </div>
        )}
        {phase === 'typing' && <div className="msg them typing"><i /><i /><i /></div>}
        {phase === 'replied' && <div className="msg them">Done. Approved all 12 🙌</div>}
      </div>
      <div className="chat-compose">
        <span>{phase === 'draft' ? 'December is ready for you…' : 'Message'}</span>
        <button type="button" onClick={send} className="chat-send">{phase === 'draft' ? 'Send link' : 'Send again'}</button>
      </div>
    </div>
  );
}

// 03: the client's thumb. Tap okay.
export function StepPhone() {
  const [ok, setOk] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  return (
    <div className="step-art art-approve">
      <div className={`phone${ok ? ' is-ok' : ''}`}>
        <span className="ph-top"><span>Dec 11 · Instagram</span><span>3 of 12</span></span>
        <span className="ph-post"><PostArt kind="hours" fit="meet" /><span className="ph-done">Approved ✓</span></span>
        <span className="ph-cap">Weekend hours are here. Fri–Sun, 8am till late.</span>
        <button ref={btn} type="button" className="ph-btn"
          onClick={() => { if (!ok) celebrate(btn.current); setOk(!ok); }}>
          {ok ? 'Undo' : 'Okay ✓'}
        </button>
      </div>
      <p className="art-hint">{ok ? 'Your agency just got a ping.' : 'Go on, tap okay.'}</p>
    </div>
  );
}
