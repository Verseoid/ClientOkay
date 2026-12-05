'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// All scroll choreography for the page. Renders nothing; drives the server-rendered markup.
export default function Motion() {
  useEffect(() => {
    const q = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T;
    const qa = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll(s)] as T[];

    const loader = q('.loader');
    const cards = qa('.card');
    const stamps = qa('.stamp');
    const nEl = q('.stack-count .n');
    const fan = (i: number) => ({ x: (i - 2) * 22, y: (i - 2) * -12, rotation: (i - 2) * 4 });

    // ---- No motion: show final states ----
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      loader.style.display = 'none';
      q('.hl-b').style.display = 'none';
      qa('.reveal-text .w').forEach((w) => (w.style.opacity = '1'));
      cards.forEach((c, i) => { const f = fan(i); c.style.transform = `translate(${f.x}px,${f.y}px) rotate(${f.rotation}deg)`; });
      nEl.textContent = String(cards.length);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    document.body.classList.add('is-loading');

    // ---- Smooth scroll ----
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a[href^="#"]');
      const t = a && document.querySelector(a.getAttribute('href')!);
      if (t) { e.preventDefault(); lenis.scrollTo(t as HTMLElement, { duration: 1.4 }); }
    };
    document.addEventListener('click', onAnchor);

    const offs: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: EventTarget, type: K, fn: (e: WindowEventMap[K]) => void) => {
      t.addEventListener(type, fn as EventListener);
      offs.push(() => t.removeEventListener(type, fn as EventListener));
    };

    const ctx = gsap.context(() => {
      const dash = (el: SVGGeometryElement) => { const L = el.getTotalLength(); gsap.set(el, { strokeDasharray: L, strokeDashoffset: L }); };

      // ---- Loader + hero intro ----
      const bubble = q<SVGGeometryElement>('.lm-bubble'), check = q<SVGGeometryElement>('.lm-check'), ring = q<SVGGeometryElement>('.ring-line');
      [bubble, check, ring].forEach(dash);
      const countEl = q('.loader-count'), count = { v: 0 };
      gsap.set('.nav, .hero-foot', { opacity: 0 });
      gsap.set('.fl', { opacity: 0, y: 40 });
      gsap.set('.hl-a .ln > span, .hl-b .ln > span', { yPercent: 140 });

      // Hero scrub is built after the intro so its start values are the settled ones.
      const buildHero = () => {
        gsap.set('.hero-okay', { yPercent: 20 });
        gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=220%', scrub: 0.8, pin: true, refreshPriority: 1 } })
          .to('.scroll-cue', { opacity: 0, duration: 0.2 }, 0)
          .to('.hl-a .ln > span', { yPercent: -140, stagger: 0.06, duration: 0.5, ease: 'power2.in' }, 0.1)
          .to('.hl-b .ln > span', { yPercent: 0, stagger: 0.06, duration: 0.5, ease: 'power2.out' }, 0.6)
          .to('.hl-b .ln > span', { yPercent: -140, stagger: 0.06, duration: 0.5, ease: 'power2.in' }, 1.5)
          .to('.fl-l', { x: -140, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power2.in' }, 1.3)
          .to('.fl-r', { x: 140, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power2.in' }, 1.3)
          .to('.ring-fill', { attr: { r: 48 }, duration: 0.8, ease: 'power3.inOut' }, 1.6)
          .to('.ring-line', { opacity: 0, duration: 0.3 }, 1.9)
          .to('.hero-okay', { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power2.out' }, 2.25)
          .to({}, { duration: 0.5 });
        ScrollTrigger.refresh();
      };

      gsap.timeline()
        .to(bubble, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
        .to(count, { v: 100, duration: 1.4, ease: 'power2.inOut',
          onUpdate: () => { countEl.textContent = String(Math.round(count.v)).padStart(3, '0'); } }, 0)
        .to(check, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, '-=0.3')
        .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=0.25')
        .to('.hl-a .ln > span', { yPercent: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, '-=0.4')
        .to(ring, { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut', onComplete: () => { gsap.set(ring, { strokeDasharray: 'none' }); } }, '<')
        .to('.nav, .hero-foot', { opacity: 1, duration: 0.8 }, '<0.3')
        .to('.fl', { opacity: 1, y: 0, duration: 1.2, stagger: 0.09, ease: 'expo.out' }, '<0.2')
        .add(() => { loader.style.display = 'none'; document.body.classList.remove('is-loading'); buildHero(); lenis.start(); });

      // ---- Manifesto word reveal ----
      gsap.to('.reveal-text .w', {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.reveal-text', start: 'top 80%', end: 'bottom 50%', scrub: true },
      });

      // ---- Headline fade-ups ----
      qa('.label, .stack-head h2, .report-title, .report-copy, .try-head > *, .demo, .faq-title, .faq-body, .wl-form, .wl-note').forEach((el) => {
        if (el.closest('.step')) return;
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      gsap.from('.wl-title .ln > span', { yPercent: 140, duration: 1.2, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: '.wl-title', start: 'top 80%' } });

      // ---- Steps: horizontal on desktop, fade-ups on mobile ----
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const track = q('.steps-track');
        const dist = () => track.scrollWidth - innerWidth;
        const slide = gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.steps', start: 'top top', end: () => '+=' + dist(), scrub: 0.6, pin: true, invalidateOnRefresh: true } });
        qa('.step').slice(1).forEach((s) => {
          gsap.from(s.querySelectorAll('.step-text > *, .step-art'), { x: 120, opacity: 0, stagger: 0.06, ease: 'power2.out',
            scrollTrigger: { trigger: s, containerAnimation: slide, start: 'left 90%', end: 'left 35%', scrub: true } });
        });
      });
      mm.add('(max-width: 767px)', () => {
        qa('.step-text, .step-art').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' } }));
      });
      gsap.from('.cal-cell', { scale: 0.6, opacity: 0, stagger: { each: 0.06, from: 'random' }, duration: 0.8, ease: 'back.out(2)',
        scrollTrigger: { trigger: '.cal', start: 'top 80%' } });

      // ---- Stack: cards land and get stamped ----
      gsap.set(cards, { y: () => innerHeight, rotation: 0 });
      gsap.set(stamps, { scale: 0 });
      const stackTl = gsap.timeline({
        scrollTrigger: { trigger: '.stack', start: 'top top', end: '+=260%', scrub: 0.6, pin: true, invalidateOnRefresh: true },
        onUpdate: () => { nEl.textContent = String(stamps.filter((s) => Number(gsap.getProperty(s, 'scale')) > 0.5).length); },
      });
      cards.forEach((c, i) => {
        stackTl.to(c, { ...fan(i), duration: 1, ease: 'power3.out' }, i * 1.1)
          .to(stamps[i], { scale: 1, duration: 0.3, ease: 'back.out(3)' }, i * 1.1 + 0.8);
      });
      stackTl.to({}, { duration: 0.6 });

      // ---- Marquee: drifts on its own, speeds up and flips with scroll ----
      const marquee = gsap.to('.marquee-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: (self) => {
        const v = self.getVelocity() / 300;
        gsap.to(marquee, { timeScale: (self.direction || 1) * Math.min(6, 1 + Math.abs(v)), duration: 0.3, overwrite: true });
        gsap.to(marquee, { timeScale: self.direction || 1, duration: 1.2, delay: 0.3 });
      } });

      // ---- Pointer-only extras: magnetic buttons, hero parallax ----
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const hx = gsap.quickTo('.hero-copy', 'x', { duration: 1, ease: 'power3' });
        const hy = gsap.quickTo('.hero-copy', 'y', { duration: 1, ease: 'power3' });
        const rx = gsap.quickTo('.ring', 'x', { duration: 1.4, ease: 'power3' });
        const ry = gsap.quickTo('.ring', 'y', { duration: 1.4, ease: 'power3' });
        const fx = gsap.quickTo('.floaters', 'x', { duration: 1.6, ease: 'power3' });
        const fy = gsap.quickTo('.floaters', 'y', { duration: 1.6, ease: 'power3' });
        on(window, 'pointermove', (e) => {
          const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          hx(nx * 24); hy(ny * 16); rx(nx * -14); ry(ny * -10); fx(nx * -36); fy(ny * -24);
        });

        qa('.magnetic').forEach((el) => {
          const mx = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
          const my = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
          on(el, 'pointermove', (e) => {
            const r = el.getBoundingClientRect();
            mx((e.clientX - r.left - r.width / 2) * 0.35); my((e.clientY - r.top - r.height / 2) * 0.35);
          });
          on(el, 'pointerleave', () => { mx(0); my(0); });
        });
      }

      // ---- Footer wordmark rises in ----
      gsap.from('.foot-big', { yPercent: 40, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: '.foot-big', start: 'top bottom', end: 'bottom bottom', scrub: true } });

      // ---- Nav: hide on scroll down, show on scroll up ----
      const nav = q('.nav');
      let lastY = 0;
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => {
        const y = self.scroll();
        nav.classList.toggle('is-scrolled', y > 40);
        nav.classList.toggle('is-hidden', y > lastY && y > 200);
        lastY = y;
      } });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      offs.forEach((f) => f());
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.removeEventListener('click', onAnchor);
      document.body.classList.remove('is-loading');
    };
  }, []);

  return null;
}
