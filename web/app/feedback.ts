// "Okay" feedback: screen flash, ring ripple from the tap, a buzz on phones that support it, and a short chime.
let audio: AudioContext | null = null;

function chime() {
  try {
    audio ??= new AudioContext();
    const ctx = audio;
    const t = ctx.currentTime;
    [880, 1318.5].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      const s = t + i * 0.09;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(0.18, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.6);
      o.connect(g).connect(ctx.destination);
      o.start(s); o.stop(s + 0.65);
    });
  } catch { /* no audio: silent is fine */ }
}

function spawn(className: string, style: Partial<CSSStyleDeclaration> = {}) {
  const el = document.createElement('div');
  el.className = className;
  Object.assign(el.style, style);
  el.addEventListener('animationend', () => el.remove());
  document.body.append(el);
}

export function celebrate(from?: HTMLElement | null) {
  navigator.vibrate?.([35, 60, 35]);
  chime();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  spawn('fx-flash');
  if (from) {
    const r = from.getBoundingClientRect();
    const x = `${r.left + r.width / 2}px`, y = `${r.top + r.height / 2}px`;
    spawn('fx-ring', { left: x, top: y });
    spawn('fx-ring fx-ring-2', { left: x, top: y });
  }
}
