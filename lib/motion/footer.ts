import { $, $$, type Ctx } from './util';
import { register } from './registry';

/**
 * Wow 6 · Footer finale (every page, every motion-on tier; transform/opacity only, R-M12).
 * 1. Curtain: the footer content slides up into place as the footer enters, and a thin orange line draws across its top edge.
 * 2. Wordmark rise: the giant "harnexlab" letters rise one by one out of a clip as you reach the bottom (scrubbed), then the dot pops in.
 * 3. Pointer wave (decorative tier only): letters near the cursor lift and their orange copy fades in; the dot leans toward the cursor.
 * 4. Back to top glides with Lenis for pointer clicks; keyboard activation keeps the native jump (focus stays predictable).
 * Reduced motion / no JS: this never loads; the footer and wordmark are static and complete.
 */
export function footerWow({ gsap, gate, lenis }: Ctx): void {
  const foot = $('.site-footer');
  const mark = foot ? $('[data-footer-mark]', foot) : null;
  if (!foot || !mark) return;
  const undo: (() => void)[] = [];
  const letters = $$('.fm-l', mark);
  const dot = $('.fm-dot', mark);
  const tops = $$('.footer-inner', foot).slice(0, 1);
  const line = $('.foot-line', foot);

  // 1 · curtain + line
  const curtain = gsap.timeline({ scrollTrigger: { trigger: foot, start: 'top bottom', end: 'top 35%', scrub: 0.6 } });
  curtain.fromTo(tops, { y: -110, opacity: 0.35 }, { y: 0, opacity: 1, ease: 'none' }, 0);
  if (line) curtain.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: 'power2.out' }, 0);

  // 2 · letters rise, then the dot pops
  const rise = gsap.timeline({ scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 } });
  rise.fromTo(letters, { yPercent: 108 }, { yPercent: 0, ease: 'power3.out', duration: 0.5, stagger: 0.06 }, 0);
  if (dot) rise.fromTo(dot, { scale: 0 }, { scale: 1, ease: 'elastic.out(1, 0.45)', duration: 0.4 }, '>-0.1');
  undo.push(() => {
    for (const t of [curtain, rise]) {
      t.scrollTrigger?.kill();
      t.kill();
    }
    gsap.set([...tops, ...letters, ...(line ? [line] : []), ...(dot ? [dot] : [])], { clearProps: 'transform,opacity' });
  });

  // 3 · pointer wave (fine pointer + desktop only)
  const wrap = mark.parentElement;
  if (gate.decorative && wrap) {
    const parts = letters.map((l) => ({ w: $('.fm-w', l), o: $('.fm-o', l) })).filter((p): p is { w: HTMLElement; o: HTMLElement } => !!p.w && !!p.o);
    const waves = parts.map((p) => ({
      y: gsap.quickTo(p.w, 'yPercent', { duration: 0.45, ease: 'power3.out' }),
      a: gsap.quickTo(p.o, 'opacity', { duration: 0.35, ease: 'power2.out' }),
    }));
    const dx = dot ? gsap.quickTo(dot, 'x', { duration: 0.6, ease: 'power3.out' }) : null;
    const dy = dot ? gsap.quickTo(dot, 'y', { duration: 0.6, ease: 'power3.out' }) : null;
    let centers: number[] = [];
    let unit = 1;
    const measure = () => {
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      unit = letters[0]?.getBoundingClientRect().width || 1;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!centers.length) measure();
      waves.forEach((w, i) => {
        const k = Math.max(0, 1 - Math.abs(e.clientX - (centers[i] ?? 0)) / (unit * 1.9));
        const s = k * k * (3 - 2 * k); // smoothstep
        w.y(-13 * s);
        w.a(s);
      });
      if (dot && dx && dy) {
        const r = dot.getBoundingClientRect();
        const lim = r.width * 0.4;
        dx(gsap.utils.clamp(-lim, lim, (e.clientX - (r.left + r.width / 2)) * 0.08));
        dy(gsap.utils.clamp(-lim, lim, (e.clientY - (r.top + r.height / 2)) * 0.08));
      }
    };
    const onLeave = () => {
      waves.forEach((w) => {
        w.y(0);
        w.a(0);
      });
      dx?.(0);
      dy?.(0);
    };
    wrap.addEventListener('pointerenter', measure);
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure);
    undo.push(() => {
      wrap.removeEventListener('pointerenter', measure);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
      gsap.set([...parts.map((p) => p.w), ...parts.map((p) => p.o)], { clearProps: 'transform,opacity' });
    });
  }

  // 4 · back to top glide (pointer clicks only)
  const back = $<HTMLAnchorElement>('[data-back-top]', foot);
  if (back && lenis) {
    const go = (e: MouseEvent) => {
      if (e.detail === 0) return; // keyboard: native jump
      e.preventDefault();
      e.stopPropagation();
      lenis.scrollTo(0, { duration: 1.6 });
    };
    back.addEventListener('click', go);
    undo.push(() => back.removeEventListener('click', go));
  }

  register(() => undo.forEach((f) => f()));
}
