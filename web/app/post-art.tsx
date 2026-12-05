// Typographic "social posts" for a café brand. Drawn in a 100×125 box; the
// key content sits inside the middle 100×100 so square crops keep it.
export type PostKind = 'menu' | 'coffee' | 'hours' | 'team' | 'pour' | 'gift';

const INK = '#141414', BG = '#F5F3EE', CORAL = '#FF5C39', SAND = '#D9D4C9', CHAR = '#3A3835', PAPER = '#EAE6DD';
const sans = { fontFamily: 'var(--sans)', fontWeight: 600, letterSpacing: '-0.04em' };
const serif = { fontFamily: 'var(--serif)', fontStyle: 'italic' as const };
const small = { fontFamily: 'var(--sans)', fontWeight: 500, fontSize: 4.2, letterSpacing: '0.12em' };

export default function PostArt({ kind, fit = 'slice' }: { kind: PostKind; fit?: 'slice' | 'meet' }) {
  return (
    <svg className="post-art" viewBox="0 0 100 125" preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden="true">
      {ART[kind]}
    </svg>
  );
}

const ART: Record<PostKind, React.ReactNode> = {
  menu: (
    <>
      <rect width="100" height="125" fill={INK} />
      <text x="10" y="30" fill={CORAL} style={small}>NEW · DECEMBER</text>
      <text x="8" y="58" fill={BG} style={{ ...sans, fontSize: 27 }}>MENU</text>
      {['Masala toast', 'Cold brew tonic', 'Banana bread'].map((d, i) => (
        <g key={d}>
          <line x1="10" x2="90" y1={68 + i * 11} y2={68 + i * 11} stroke={CHAR} strokeWidth=".4" />
          <text x="10" y={75 + i * 11} fill={BG} style={{ ...sans, fontWeight: 500, fontSize: 5, letterSpacing: 0 }}>{d}</text>
          <circle cx="88" cy={73.5 + i * 11} r="1.4" fill={CORAL} />
        </g>
      ))}
    </>
  ),
  coffee: (
    <>
      <rect width="100" height="125" fill={SAND} />
      <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round">
        <path d="M44 30c-3 4 3 7 0 11M52 28c-3 4 3 7 0 11M60 30c-3 4 3 7 0 11" />
        <path d="M30 48h44l-5 30a8 8 0 0 1-8 7H43a8 8 0 0 1-8-7z" />
        <path d="M74 54h4a7 7 0 0 1 0 14h-6" />
        <path d="M26 90h52" />
      </g>
      <text x="50" y="108" textAnchor="middle" fill={INK} style={{ ...serif, fontSize: 15 }}>6am.</text>
    </>
  ),
  hours: (
    <>
      <rect width="100" height="125" fill={CORAL} />
      <text x="10" y="44" fill={INK} style={{ ...serif, fontSize: 20 }}>Weekend</text>
      <text x="9" y="66" fill={INK} style={{ ...sans, fontSize: 22 }}>hours</text>
      <line x1="10" x2="90" y1="76" y2="76" stroke={INK} strokeWidth=".5" />
      <text x="10" y="88" fill={INK} style={{ ...sans, fontWeight: 500, fontSize: 6, letterSpacing: 0 }}>Fri – Sun</text>
      <text x="90" y="88" textAnchor="end" fill={INK} style={{ ...sans, fontWeight: 500, fontSize: 6, letterSpacing: 0 }}>8am — late</text>
    </>
  ),
  team: (
    <>
      <rect width="100" height="125" fill={CHAR} />
      <circle cx="50" cy="52" r="20" fill={SAND} />
      <text x="50" y="61" textAnchor="middle" fill={INK} style={{ ...serif, fontSize: 26 }}>A</text>
      <text x="50" y="91" textAnchor="middle" fill={BG} style={{ ...sans, fontSize: 9 }}>Meet Arjun</text>
      <text x="50" y="101" textAnchor="middle" fill={CORAL} style={small}>HEAD BARISTA</text>
    </>
  ),
  pour: (
    <>
      <rect width="100" height="125" fill={PAPER} />
      <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 34h36L56 58H44z" />
        <path d="M50 58v8" strokeDasharray="1.5 2.5" />
        <path d="M38 70h24v14a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z" />
      </g>
      <path d="M39 78h22v6a6 6 0 0 1-6 6H45a6 6 0 0 1-6-6z" fill={CORAL} />
      <text x="50" y="108" textAnchor="middle" fill={INK} style={{ ...serif, fontSize: 13 }}>Pour-over, slowly.</text>
    </>
  ),
  gift: (
    <>
      <rect width="100" height="125" fill={PAPER} />
      <rect x="26" y="46" width="48" height="40" rx="2" fill={INK} />
      <rect x="22" y="38" width="56" height="11" rx="2" fill={CHAR} />
      <rect x="46" y="38" width="8" height="48" fill={CORAL} />
      <path d="M50 38c-6-10-16-8-14-2 1 3 8 3 14 2zM50 38c6-10 16-8 14-2-1 3-8 3-14 2z" fill={CORAL} />
      <text x="50" y="102" textAnchor="middle" fill={INK} style={{ ...sans, fontSize: 8.5 }}>Holiday gift boxes</text>
      <text x="50" y="110" textAnchor="middle" fill="#77736C" style={small}>LINK IN BIO</text>
    </>
  ),
};
