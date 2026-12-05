import Motion from './motion';
import WaitlistForm from './waitlist-form';
import Demo from './demo';
import Faq from './faq';
import PostArt, { type PostKind } from './post-art';
import { StepCalendar, StepChat, StepPhone } from './steps';

const BUBBLE = 'M20 8H80A12 12 0 0 1 92 20V64A12 12 0 0 1 80 76H42L22 92V76H20A12 12 0 0 1 8 64V20A12 12 0 0 1 20 8Z';
const CHECK = 'M30 42L44 56L70 30';

// Manifesto split into words at render time so the scroll reveal can light them one by one.
const MANIFESTO: (string | { em: string })[] = [
  'Every month the posts are done on time. Then the waiting starts. WhatsApp threads, email chains, screenshots, “just one small change”. ClientOkay turns a month of content into',
  { em: 'one link.' },
  'Your client taps okay. You get back to the work.',
];
const MARQUEE = ['One link', 'No login', 'Approve all', 'Comment on one', 'WhatsApp-first', 'Nothing posts without a yes', 'Report writes itself'];

const words = (s: string) => s.split(/\s+/).filter(Boolean);

const CARDS: [string, PostKind, string][] = [
  ['Mon 07', 'menu', 'New menu drop. Swipe →'],
  ['Wed 09', 'coffee', 'Behind the counter, 6am.'],
  ['Fri 11', 'hours', 'Weekend hours are here.'],
  ['Tue 15', 'team', 'Meet the team: Arjun.'],
  ['Sat 19', 'gift', 'Holiday gift boxes. Link in bio.'],
];

export default function Home() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <svg className="loader-mark" viewBox="0 0 100 100">
          <path className="lm-bubble" d={BUBBLE} />
          <path className="lm-check" d={CHECK} />
        </svg>
        <span className="loader-count">000</span>
      </div>

      <header className="nav">
        <a href="#top" className="brand" aria-label="ClientOkay home">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path fill="var(--coral)" d={BUBBLE} />
            <path d={CHECK} fill="none" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Client<b>Okay</b></span>
        </a>
        <span className="nav-meta">Approvals for social&#8209;media agencies</span>
        <a href="#waitlist" className="pill magnetic">Join waitlist</a>
      </header>

      <main id="top">
        {/* 01 HERO: pinned, scroll-scrubbed */}
        <section className="hero">
          <div className="hero-stage">
            <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="ring-line" cx="50" cy="50" r="48" />
              <circle className="ring-fill" cx="50" cy="50" r="0" />
            </svg>
            <h1 className="hero-copy">
              <span className="hl hl-a">
                <span className="ln"><span>Your content</span></span>
                <span className="ln"><span>is <em>ready.</em></span></span>
              </span>
              <span className="hl hl-b" aria-hidden="true">
                <span className="ln"><span>Is your</span></span>
                <span className="ln"><span><em>client?</em></span></span>
              </span>
            </h1>
            <p className="hero-okay" aria-hidden="true"><em>Okay.</em></p>

            {/* Story cards around the circle: the chase on the left, the okay on the right */}
            <div className="floaters" aria-hidden="true">
              <div className="fl fl-l fl-1"><div className="fl-in fl-post">
                <span className="fl-img" /><span className="fl-meta">Fri 11 · Instagram</span><b>Weekend hours are here.</b>
              </div></div>
              <div className="fl fl-l fl-2"><div className="fl-in fl-msg">
                Can we try a warmer photo? And maybe shorter? 🙏<small>Client · 11:42 pm</small>
              </div></div>
              <div className="fl fl-l fl-3"><div className="fl-in fl-chip">
                <i className="dot" />Follow-up #4 sent
              </div></div>
              <div className="fl fl-r fl-4"><div className="fl-in fl-ok">
                <span className="fl-check">✓</span><span><b>Okay</b><small>Priya approved December</small></span>
              </div></div>
              <div className="fl fl-r fl-5"><div className="fl-in fl-progress">
                <span className="fl-meta">Brewhouse · December</span><span className="bar"><i /></span><b>12 of 12 approved</b>
              </div></div>
              <div className="fl fl-r fl-6"><div className="fl-in fl-chip">
                <i className="dot ok" />Scheduled · Fri 8:00
              </div></div>
            </div>
            <div className="hero-foot">
              <span>Bengaluru — 2026</span>
              <span className="scroll-cue">Scroll</span>
              <span>Early access</span>
            </div>
          </div>
        </section>

        {/* MARQUEE: speeds up with scroll velocity */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span className="marquee-set" key={k}>
                {MARQUEE.map((m) => <span key={m}>{m}<i /></span>)}
              </span>
            ))}
          </div>
        </div>

        {/* 02 MANIFESTO: word reveal */}
        <section className="manifesto">
          <span className="label">(01) The problem</span>
          <p className="reveal-text">
            {MANIFESTO.map((part, i) =>
              typeof part === 'string'
                ? words(part).map((w, j) => <span key={`${i}-${j}`}><span className="w">{w}</span> </span>)
                : <em key={i}>{words(part.em).map((w, j) => <span key={j}><span className="w">{w}</span> </span>)}</em>
            )}
          </p>
        </section>

        {/* 03 STEPS: horizontal pinned scroll */}
        <section className="steps" id="how">
          <div className="steps-track">
            <article className="step">
              <div className="step-text">
                <span className="label">(02) How it works</span>
                <span className="step-num">01</span>
                <h2>Drop in<br /><em>the month.</em></h2>
                <p>Captions, creatives and dates for every brand, laid out the way your client already thinks: as a calendar.</p>
              </div>
              <StepCalendar />
            </article>
            <article className="step">
              <div className="step-text">
                <span className="step-num">02</span>
                <h2>Send<br /><em>one link.</em></h2>
                <p>On WhatsApp, where your clients actually reply. No account, no password, no app to install.</p>
              </div>
              <StepChat />
            </article>
            <article className="step">
              <div className="step-text">
                <span className="step-num">03</span>
                <h2>They tap<br /><em>okay.</em></h2>
                <p>Approve all, or comment on one. Nothing is published until a human says yes.</p>
              </div>
              <StepPhone />
            </article>
          </div>
        </section>

        {/* 04 STACK: cards stamped as you scroll */}
        <section className="stack">
          <div className="stack-stage">
            <div className="stack-head">
              <span className="label">(03) Approval</span>
              <h2>A month, <em>approved</em><br />before lunch.</h2>
            </div>
            <div className="cards" aria-hidden="true">
              {CARDS.map(([d, kind, cap]) => (
                <div className="card" key={d}>
                  <span className="cd">{d}</span><span className="cv"><PostArt kind={kind} /></span><span className="cap">{cap}</span><span className="stamp">Okay</span>
                </div>
              ))}
            </div>
            <div className="stack-count"><span className="n">0</span>/5 approved</div>
          </div>
        </section>

        {/* TRY IT: playable client view */}
        <section className="try" id="try">
          <div className="try-head">
            <span className="label">(04) Try it</span>
            <h2>Be the client<br />for <em>ten seconds.</em></h2>
            <p>This is what your client sees when they open the link. No app, no password. Tap away.</p>
          </div>
          <Demo />
        </section>

        {/* 05 REPORT */}
        <section className="report">
          <span className="label">(05) Reporting</span>
          <h2 className="report-title">The report <em>writes itself.</em></h2>
          <p className="report-copy">Approvals, comments and publish dates roll into one clean monthly summary for every client. Nothing to assemble at the end of the month.</p>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq">
          <div>
            <span className="label">(06) Questions</span>
            <h2 className="faq-title">Questions,<br /><em>answered.</em></h2>
          </div>
          <Faq />
        </section>

        {/* 07 WAITLIST */}
        <section className="waitlist" id="waitlist">
          <h2 className="wl-title">
            <span className="ln"><span>Spend less time</span></span>
            <span className="ln"><span><em>following up.</em></span></span>
          </h2>
          <WaitlistForm />
        </section>
      </main>

      <footer className="foot">
        <div className="foot-top">
          <div className="foot-lead">
            <p>Clients approve.<br /><em>You get back to work.</em></p>
            <a href="#waitlist" className="foot-cta magnetic">Join the waitlist <span aria-hidden="true">→</span></a>
          </div>
          <nav className="foot-cols" aria-label="Footer">
            <div>
              <span className="foot-h">Site</span>
              <a href="#how">How it works</a>
              <a href="#try">Try it</a>
              <a href="#faq">Questions</a>
              <a href="#waitlist">Waitlist</a>
            </div>
            <div>
              <span className="foot-h">Built for</span>
              <span>Social-media agencies</span>
              <span>Freelance managers</span>
              <span>Small content studios</span>
            </div>
            <div>
              <span className="foot-h">Status</span>
              <span className="foot-status"><i />Early access</span>
              <span>Opening December 2026</span>
              <span>Made in Bengaluru</span>
            </div>
          </nav>
        </div>
        <div className="foot-big" aria-hidden="true">Client<b>Okay</b></div>
        <div className="foot-bar">
          <span>© 2026 ClientOkay</span>
          <span>Nothing posts without a yes.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <Motion />
    </>
  );
}
