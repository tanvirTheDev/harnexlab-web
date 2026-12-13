import { register } from './registry';
import { $, $$, type Ctx } from './util';

/**
 * Wow 9 · /contact. Transform and opacity only; everything is visible and complete if this never runs.
 * 1. Hero: the two halves of the mark fly in and lock, leaving the gap. Then the "complex" chips are pulled into it
 *    one by one and "One simple system" pops out, on a loop that pauses off screen.
 * 2. Booking panels open toward the reader; form fields follow. The calendar placeholder ripples and a ring hops.
 * 3. Contact cards flip up; the next-steps line draws with the scroll. Desktop pointers: the mark and cards tilt.
 */
export function contactWow({ gsap, ScrollTrigger, gate }: Ctx): void {
  const lock = $('.ct-lock');
  if (!lock) return;
  const undo: (() => void)[] = [];

  const ctx = gsap.context(() => {
    const mark = $('.ct-lock__mark', lock)!;
    const bits = $$('.ct-bit', lock);
    const out = $('.ct-out', lock)!;
    const rings = $$('.ct-lock__ring', lock);

    // 1 · lock, then the loop
    const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
    const toCentre = (el: HTMLElement) => ({
      x: () => mark.offsetLeft + mark.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
      y: () => mark.offsetTop + mark.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
    });
    loop.to(out, { scale: 0.6, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0);
    bits.forEach((b, i) => {
      const at = 0.3 + i * 0.28;
      loop.to(b, { ...toCentre(b), scale: 0.25, opacity: 0, duration: 0.8, ease: 'power3.in' }, at);
      loop.to(mark, { scale: 1.07, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out' }, at + 0.72);
    });
    loop.to(out, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(2.2)' }, '+=0.15');
    loop.fromTo(rings, { scale: 1, opacity: 1 }, { scale: 1.12, opacity: 0.35, duration: 0.5, yoyo: true, repeat: 1, stagger: 0.12 }, '<');
    loop.fromTo(bits, { x: 0, y: 0, scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.8)', immediateRender: false }, '+=1.2');

    let onScreen = false;
    let ready = false;
    const sync = () => (ready && onScreen ? loop.play() : loop.pause());
    gsap.timeline({ delay: 0.2, onComplete: () => { ready = true; sync(); } })
      .from('.ct-lock__orange', { x: -700, y: -500, rotation: -40, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'expo.out' }, 0)
      .from('.ct-lock__arch', { x: 700, y: -500, rotation: 40, opacity: 0, transformOrigin: '50% 50%', duration: 0.9, ease: 'expo.out' }, 0.12)
      .from(rings, { scale: 0.5, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, 0.55)
      .from(bits, { scale: 0, opacity: 0, duration: 0.45, stagger: 0.08, ease: 'back.out(2)' }, 0.7)
      .from(out, { y: 18, opacity: 0, duration: 0.45, ease: 'power3.out' }, 1.1);
    ScrollTrigger.create({ trigger: lock, start: 'top bottom', end: 'bottom top', onToggle: (s) => { onScreen = s.isActive; sync(); }, onRefresh: (s) => { onScreen = s.isActive; sync(); } });

    // 2 · booking
    const book = $('.ct-book__grid');
    if (book) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: book, start: 'top 80%', once: true } });
      tl.from('.ct-panel', { rotationX: -18, y: 70, opacity: 0, transformOrigin: '50% 100%', duration: 0.9, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,opacity' });
      tl.from('.ct-write .form-meter, .ct-write .field, .ct-write .turnstile-slot', { x: 34, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.3);
      const cells = $$('.ct-cal__grid i');
      if (cells.length) {
        tl.from(cells, { scale: 0, opacity: 0, duration: 0.4, ease: 'back.out(2)', stagger: { each: 0.018, grid: [5, 7], from: 'start' }, clearProps: 'transform,opacity' }, 0.35);
        const pick = $('.ct-cal__pick')!;
        const hop = gsap.timeline({ repeat: -1, repeatRefresh: true, paused: true });
        const cell = () => cells[gsap.utils.random(7, 27, 1)]!;
        let target = cells[9]!;
        hop.call(() => { target = cell(); gsap.set(pick, { width: target.offsetWidth, height: target.offsetHeight }); })
          .to(pick, { x: () => target.offsetLeft, y: () => target.offsetTop, opacity: 1, duration: 0.55, ease: 'power3.inOut' }, 0.05)
          .fromTo(pick, { scale: 1 }, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1, immediateRender: false })
          .to({}, { duration: 0.8 });
        ScrollTrigger.create({ trigger: book, start: 'top 70%', end: 'bottom top', onToggle: (s) => (s.isActive ? hop.play() : hop.pause()), onRefresh: (s) => (s.isActive ? hop.play() : hop.pause()) });
      }
    }

    // 3 · cards and steps
    const cards = $$('.ct-card');
    if (cards.length) {
      gsap.from(cards, { rotationY: -70, x: -30, opacity: 0, transformOrigin: '0% 50%', duration: 0.8, stagger: 0.11, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.ct-cards', start: 'top 85%', once: true } });
    }
    const line = $('.ct-steps__line i');
    if (line) {
      const across = () => line.offsetWidth > line.offsetHeight;
      gsap.fromTo(line, { scaleX: () => (across() ? 0 : 1), scaleY: () => (across() ? 1 : 0) },
        { scaleX: 1, scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ct-steps', start: 'top 85%', end: 'bottom 65%', scrub: 0.6, invalidateOnRefresh: true } });
      $$('.ct-steps li').forEach((li, i) =>
        gsap.from(li, { y: 36, opacity: 0, duration: 0.6, delay: i * 0.14, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.ct-steps', start: 'top 85%', once: true } }),
      );
    }
  });
  undo.push(() => ctx.revert());

  // Desktop pointer tilt
  if (gate.decorative) {
    [lock, ...$$('.ct-card')].forEach((el) => {
      const max = el === lock ? 9 : 6;
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * max, rotationX: (0.5 - (e.clientY - r.top) / r.height) * max, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
      };
      const leave = () => gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      undo.push(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: 'transform' });
      });
    });
  }
  register(() => undo.forEach((f) => f()));
}
